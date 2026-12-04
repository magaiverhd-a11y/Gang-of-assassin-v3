import { setFxRenderContext } from './affinityFx';
import { drawAffinityZones, drawFxBehind, drawFxFront } from './fxDraw';
import { GameEngine } from './engine';
import { CAMP_FIRE_X } from './level';
import { drawMobaWorld } from './mobaRenderer';
import { drawEnfoWorld } from './enfoRenderer';
import { drawExpeditionWorld } from './expeditionRenderer';
import { drawEspionageWorld } from './espionageRenderer';
import {
  drawAfterimage,
  drawBossDeathSequence,
  drawCampfire,
  drawElementalArc,
  drawElementalPlayerAura,
  drawEnemySprite,
  drawDeathMark,
  drawExecutionMark,
  drawGasCloud,
  drawGrappleHook,
  drawGroundHazard,
  drawHangingBrazier,
  drawHidingSpotBack,
  drawHidingSpotFront,
  drawInteractable,
  drawMinstrelAimReticle,
  drawMinstrelEffects,
  drawPhantomAlly,
  drawPlatformTile,
  drawPlayerSprite,
  drawProjectile,
  drawSecretWall,
  drawShockwaveRing,
  drawSparkleParticle,
  drawTorch,
  drawWeaponAttack,
  drawWorldPickup,
} from './sprites';
import { Enemy, PartyFighter, Platform, Player, StageDef, StageTheme, TuningConfig } from './types';

function drawArenaRelicPedestal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  time: number
): void {
  const bob = Math.sin(time * 3.1) * 7;
  const ry = y + bob;
  ctx.save();
  // Pulsing golden-crimson colosseum beacon
  const glow = ctx.createRadialGradient(x, ry, 6, x, ry, 74);
  glow.addColorStop(0, 'rgba(253, 224, 71, 0.78)');
  glow.addColorStop(0.42, 'rgba(244, 63, 94, 0.34)');
  glow.addColorStop(1, 'rgba(244, 63, 94, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, ry, 74, 0, Math.PI * 2);
  ctx.fill();

  // Rotating outer rune ring
  ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.arc(x, ry, 34 + Math.sin(time * 4) * 3, time * 0.9, time * 0.9 + Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);

  // Floating diamond Raid Boss Relic crystal
  ctx.fillStyle = '#fde047';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x, ry - 20);
  ctx.lineTo(x + 15, ry);
  ctx.lineTo(x, ry + 20);
  ctx.lineTo(x - 15, ry);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.moveTo(x, ry - 10);
  ctx.lineTo(x + 7, ry);
  ctx.lineTo(x, ry + 10);
  ctx.lineTo(x - 7, ry);
  ctx.closePath();
  ctx.fill();

  ctx.font = '700 10px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#080a10';
  ctx.lineWidth = 3;
  ctx.strokeText('RAID BOSS RELIC', x, ry - 32);
  ctx.fillStyle = '#fde68a';
  ctx.fillText('RAID BOSS RELIC', x, ry - 32);
  ctx.restore();
}

function drawPartyFighter(
  ctx: CanvasRenderingContext2D,
  fighter: PartyFighter,
  templatePlayer: Player,
  scale: number,
  time: number,
  isArena: boolean
): void {
  const h = templatePlayer.baseH * scale;
  ctx.save();
  if (!fighter.alive) {
    ctx.globalAlpha = 0.34;
  }

  // Colored ground slot ring so P1-P4 are unmistakably readable in hectic fights
  ctx.strokeStyle = fighter.color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(fighter.x, fighter.y - 2, 18 * scale, 5 * scale, 0, 0, Math.PI * 2);
  ctx.stroke();

  const isSneaking =
    fighter.alive &&
    (fighter.crouching || fighter.stealthState === 'sneak_flank' || fighter.stealthState === 'hide');
  if (isSneaking) {
    ctx.globalAlpha = fighter.stealthState === 'hide' ? 0.55 : 0.78;
  }

  // Build lightweight Player proxy to reuse the full bespoke hero sprite art!
  const proxy: Player = {
    ...templatePlayer,
    characterId: fighter.characterId,
    weapon: fighter.weapon,
    attackWeapon: fighter.weapon,
    skin: fighter.skin,
    x: fighter.x,
    y: fighter.y,
    vx: fighter.vx,
    vy: fighter.vy,
    facing: fighter.facing,
    onGround: fighter.onGround,
    crouching: Boolean(fighter.crouching),
    isHidden: fighter.stealthState === 'hide',
    hp: fighter.hp,
    maxHp: fighter.maxHp,
    attackState: fighter.attackState,
    attackTimer: fighter.attackTimer,
    flashTimer: fighter.flashTimer,
    invulnTimer: fighter.invulnTimer > 0 && fighter.alive ? 0.1 : 0,
    animTime: fighter.animTime,
    armorShield: 0,
    fireWeaponTimer: 0,
    katanaChargeTimer: 0,
    katanaMegaSlashTimer: 0,
    shadowChainTimer: 0,
    baseElements: [],
    combinedElement: null,
  };
  drawPlayerSprite(ctx, proxy, scale);

  // Floating P2/P3/P4 nameplate + HP bar
  const barW = 48;
  const barH = 5;
  const topY = fighter.y - (fighter.crouching ? templatePlayer.crouchBaseH * scale : h) - 22;
  const pct = Math.max(0, Math.min(1, fighter.hp / Math.max(1, fighter.maxHp)));

  ctx.globalAlpha = fighter.alive ? 0.96 : 0.65;
  ctx.fillStyle = '#090c14';
  ctx.fillRect(fighter.x - barW / 2 - 1, topY - 1, barW + 2, barH + 2);
  const teamBarColor =
    fighter.team === 'blue' ? '#38bdf8' : fighter.team === 'red' ? '#f43f5e' : isArena ? '#ef4444' : fighter.color;
  ctx.fillStyle = teamBarColor;
  ctx.fillRect(fighter.x - barW / 2, topY, barW * pct, barH);

  const stealthTag =
    !isArena && fighter.alive && fighter.stealthState === 'sneak_flank'
      ? ' · FLANK'
      : !isArena && fighter.alive && (fighter.stealthState === 'hide' || fighter.crouching)
        ? ' · SNEAK'
        : '';
  const teamPrefix = fighter.team === 'blue' ? '[BLUE] ' : fighter.team === 'red' ? '[RED] ' : `P${fighter.slotIndex + 1} · `;
  const label = `${teamPrefix}${fighter.name.replace(' [BOT]', '')}${fighter.isBot ? ' [BOT]' : ''}${stealthTag}`;
  ctx.font = '700 9.5px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.strokeStyle = '#07090f';
  ctx.lineWidth = 3;
  ctx.strokeText(fighter.alive ? label : `${label} · KO`, fighter.x, topY - 5);
  ctx.fillStyle = fighter.alive ? (stealthTag ? '#fda4af' : teamBarColor) : '#94a3b8';
  ctx.fillText(fighter.alive ? label : `${label} · KO`, fighter.x, topY - 5);

  if (isArena && fighter.alive && Math.sin(time * 7 + fighter.slotIndex) > 0.65) {
    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(fighter.x + barW / 2 + 5, topY + barH / 2, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawUnitStatuses(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pips: { label: string; color: string }[]
): void {
  if (pips.length === 0) return;
  ctx.save();
  ctx.font = 'bold 8px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const w = 28;
  const start = x - (pips.length * (w + 3)) / 2;
  pips.forEach((pip, i) => {
    const px = start + i * (w + 3);
    ctx.fillStyle = 'rgba(8, 10, 16, 0.82)';
    ctx.fillRect(px, y, w, 12);
    ctx.strokeStyle = pip.color;
    ctx.lineWidth = 1;
    ctx.strokeRect(px, y, w, 12);
    ctx.fillStyle = pip.color;
    ctx.fillText(pip.label, px + w / 2, y + 6);
  });
  ctx.restore();
}

function enemyStatusPips(enemy: Enemy): { label: string; color: string }[] {
  const pips: { label: string; color: string }[] = [];
  if (enemy.burnTimer > 0) pips.push({ label: `BRN ${Math.ceil(enemy.burnTimer)}`, color: '#fb923c' });
  if ((enemy.freezeTimer ?? 0) > 0) pips.push({ label: `ICE ${Math.ceil(enemy.freezeTimer ?? 0)}`, color: '#7dd3fc' });
  else if ((enemy.chillTimer ?? 0) > 0) pips.push({ label: `SLW ${Math.ceil(enemy.chillTimer ?? 0)}`, color: '#38bdf8' });
  if ((enemy.stunTimer ?? 0) > 0) pips.push({ label: `STN ${Math.ceil(enemy.stunTimer ?? 0)}`, color: '#fde047' });
  if ((enemy.poisonTimer ?? 0) > 0) {
    pips.push({ label: `PSN${enemy.poisonStacks ?? 1} ${Math.ceil(enemy.poisonTimer ?? 0)}`, color: '#84cc16' });
  }
  if ((enemy.blindTimer ?? 0) > 0) pips.push({ label: `BLD ${Math.ceil(enemy.blindTimer ?? 0)}`, color: '#e879f9' });
  return pips;
}

function playerStatusPips(p: Player): { label: string; color: string }[] {
  const pips: { label: string; color: string }[] = [];
  if (p.statusBurnTimer > 0) pips.push({ label: `BRN ${Math.ceil(p.statusBurnTimer)}`, color: '#fb923c' });
  if (p.statusFreezeTimer > 0) pips.push({ label: `ICE ${Math.ceil(p.statusFreezeTimer)}`, color: '#7dd3fc' });
  else if (p.statusSoakedTimer > 0) pips.push({ label: `SLW ${Math.ceil(p.statusSoakedTimer)}`, color: '#38bdf8' });
  if (p.statusStunTimer > 0) pips.push({ label: `STN ${Math.ceil(p.statusStunTimer)}`, color: '#fde047' });
  if (p.statusPoisonTimer > 0) pips.push({ label: `PSN${p.statusPoisonStacks} ${Math.ceil(p.statusPoisonTimer)}`, color: '#84cc16' });
  if (p.statusBlindTimer > 0) pips.push({ label: `BLD ${Math.ceil(p.statusBlindTimer)}`, color: '#e879f9' });
  return pips;
}

export function renderGame(
  ctx: CanvasRenderingContext2D,
  engine: GameEngine,
  tuning: TuningConfig,
  viewportW: number,
  viewportH: number
): void {
  // Tuning v2: render with the same per-character tuning the engine simulates with.
  tuning = engine.effectiveTuning ?? tuning;
  setFxRenderContext(tuning.fx, engine.time, engine.fx.mobile);
  const stage = engine.currentStage;
  const theme = stage.theme;

  // 1. Stage-themed Sky / Interior Backdrop
  const env = stage.environment ?? 'castle';
  const frostStyle = engine.frostVisualStyle ?? 'moonlit_gothic';
  const skyGrad = ctx.createLinearGradient(0, 0, 0, viewportH);
  if (env === 'frost' && frostStyle === 'crimson_eclipse') {
    skyGrad.addColorStop(0, '#0d030a');
    skyGrad.addColorStop(0.52, '#2d081c');
    skyGrad.addColorStop(1, '#4f1229');
  } else if (env === 'frost' && frostStyle === 'astral_cathedral') {
    skyGrad.addColorStop(0, '#0b1938');
    skyGrad.addColorStop(0.48, '#2d3f6e');
    skyGrad.addColorStop(0.82, '#8b6369');
    skyGrad.addColorStop(1, '#c99068');
  } else {
    skyGrad.addColorStop(0, theme.skyTop);
    skyGrad.addColorStop(1, theme.skyBottom);
  }
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, viewportW, viewportH);

  // Biome Celestial Sky: Blazing Scorching Desert Sun, Ringed Alien Planet, or Moon
  const isSandNight = false;
  const isSandSun = env === 'sand';
  const sandStage = Math.max(1, Math.min(5, stage.roomNumber || 1));
  const moonX = stage.isCamp
    ? viewportW * 0.64
    : stage.isBigBossRoom
      ? viewportW * 0.5
      : isSandSun
        ? viewportW * (sandStage === 4 ? 0.66 : sandStage === 3 ? 0.6 : 0.72) - (engine.camera.x / Math.max(1, stage.worldWidth)) * 120
        : viewportW * 0.76 - (engine.camera.x / stage.worldWidth) * 90;
  const moonY = isSandSun
    ? sandStage === 1
      ? viewportH * 0.16
      : sandStage === 2
        ? viewportH * 0.19
        : sandStage === 3
          ? viewportH * 0.22
          : sandStage === 4
            ? viewportH * 0.34
            : viewportH * 0.15
    : stage.isBigBossRoom
      ? viewportH * 0.24
      : viewportH * 0.18;
  const moonR = isSandSun
    ? sandStage === 5
      ? 114
      : sandStage === 4
        ? 100
        : sandStage === 3
          ? 86
          : 74
    : stage.isBigBossRoom
      ? 54
      : stage.isCamp
        ? 44
        : 36;

  if (isSandSun) {
    // BLAZING SCORCHING DESERT SUN CLIMAX: Blinding solar corona, dual counter-rotating flares, lens beams & oppressive heat!
    const isSunset = sandStage === 4;
    const isHeatwave = sandStage === 3;
    const isZenithClimax = sandStage === 5;
    const heatPulse = Math.sin(engine.time * (isZenithClimax ? 3.8 : 2.3)) * 0.06;
    const glareR = Math.max(viewportW * (isZenithClimax ? 1.05 : 0.88), moonR * (isZenithClimax ? 9.5 : 8.5));
    const sunGlare = ctx.createRadialGradient(moonX, moonY, moonR * 0.25, moonX, moonY, glareR);
    sunGlare.addColorStop(0, 'rgba(255, 255, 240, 0.99)');
    sunGlare.addColorStop(0.16, isSunset ? 'rgba(253, 186, 116, 0.82)' : isZenithClimax ? 'rgba(254, 249, 195, 0.92)' : 'rgba(254, 240, 138, 0.82)');
    sunGlare.addColorStop(0.38, isSunset ? 'rgba(234, 88, 12, 0.44)' : isZenithClimax ? 'rgba(250, 204, 21, 0.50)' : isHeatwave ? 'rgba(245, 158, 11, 0.44)' : 'rgba(251, 191, 36, 0.36)');
    sunGlare.addColorStop(0.72, isSunset ? 'rgba(185, 28, 28, 0.18)' : isZenithClimax ? 'rgba(234, 88, 12, 0.22)' : 'rgba(234, 120, 18, 0.14)');
    sunGlare.addColorStop(1, 'rgba(234, 88, 12, 0)');
    ctx.fillStyle = sunGlare;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Primary & secondary counter-rotating blazing solar flare rays across the entire sky
    ctx.save();
    ctx.translate(moonX, moonY);
    const rayCount = isZenithClimax ? 18 : 14;
    const rayRot = engine.time * (isZenithClimax ? 0.08 : 0.048);
    for (let r = 0; r < rayCount; r++) {
      const a = rayRot + (r * Math.PI * 2) / rayCount;
      const spread = r % 2 === 0 ? (isZenithClimax ? 0.095 : 0.085) : 0.045;
      const len = viewportW * 1.1;
      ctx.fillStyle =
        r % 2 === 0
          ? isSunset
            ? 'rgba(253, 186, 116, 0.11)'
            : isZenithClimax
              ? 'rgba(255, 251, 235, 0.16)'
              : 'rgba(254, 249, 195, 0.12)'
          : isZenithClimax
            ? 'rgba(250, 204, 21, 0.09)'
            : 'rgba(251, 191, 36, 0.06)';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a - spread) * len, Math.sin(a - spread) * len);
      ctx.lineTo(Math.cos(a + spread) * len, Math.sin(a + spread) * len);
      ctx.closePath();
      ctx.fill();
    }
    if (isZenithClimax || isHeatwave) {
      // Counter-rotating blazing inner corona spokes
      const cRot = -engine.time * 0.11;
      for (let r = 0; r < 10; r++) {
        const a = cRot + (r * Math.PI * 2) / 10;
        const len = moonR * (isZenithClimax ? 4.4 : 3.2);
        ctx.fillStyle = isZenithClimax ? 'rgba(255, 255, 255, 0.14)' : 'rgba(254, 240, 138, 0.09)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a - 0.05) * len, Math.sin(a - 0.05) * len);
        ctx.lineTo(Math.cos(a + 0.05) * len, Math.sin(a + 0.05) * len);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();

    // Horizontal blinding solar heat-glare flare streak
    const streakGrad = ctx.createLinearGradient(0, moonY, viewportW, moonY);
    streakGrad.addColorStop(0, 'rgba(254, 249, 195, 0)');
    streakGrad.addColorStop(0.5, isZenithClimax ? `rgba(255, 255, 240, ${0.34 + heatPulse})` : `rgba(254, 249, 195, ${0.18 + heatPulse})`);
    streakGrad.addColorStop(1, 'rgba(254, 249, 195, 0)');
    ctx.fillStyle = streakGrad;
    ctx.fillRect(0, moonY - moonR * 0.22, viewportW, moonR * 0.44);

    // Pulsing concentric desert heat-shock rings around the sun
    ctx.save();
    const ringCount = isZenithClimax ? 4 : 3;
    for (let ring = 1; ring <= ringCount; ring++) {
      const rr = moonR * (1.22 + ring * 0.38) + Math.sin(engine.time * (isZenithClimax ? 3.2 : 2.2) + ring * 1.4) * 6;
      ctx.strokeStyle = isSunset
        ? `rgba(253, 186, 116, ${0.32 - ring * 0.06})`
        : isZenithClimax
          ? `rgba(255, 255, 235, ${0.42 - ring * 0.08})`
          : `rgba(254, 249, 195, ${0.32 - ring * 0.07})`;
      ctx.lineWidth = ring === 1 ? 3.5 : 2;
      ctx.beginPath();
      ctx.arc(moonX, moonY, rr, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Blinding incandescent sun core
    const discGrad = ctx.createRadialGradient(moonX, moonY, moonR * 0.1, moonX, moonY, moonR);
    discGrad.addColorStop(0, '#ffffff');
    discGrad.addColorStop(0.58, isZenithClimax ? '#ffffff' : isSunset ? '#fef08a' : '#fefce8');
    discGrad.addColorStop(0.86, isSunset ? '#fb923c' : '#fde047');
    discGrad.addColorStop(1, isSunset ? '#ea580c' : '#f59e0b');
    ctx.fillStyle = discGrad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
  } else if (isSandNight) {
    // STRONG DESERT NIGHT: Twinkling starfield + glowing silver crescent moon!
    ctx.save();
    for (let i = 0; i < 48; i++) {
      const sx = ((i * 97 + 31) % viewportW + viewportW) % viewportW;
      const sy = (i * 53 + 19) % (viewportH * 0.56);
      const tw = 0.35 + Math.sin(engine.time * 2.4 + i * 1.7) * 0.45;
      ctx.fillStyle = i % 5 === 0 ? `rgba(253, 224, 71, ${tw})` : `rgba(224, 242, 254, ${tw})`;
      const sz = i % 4 === 0 ? 2.6 : 1.6;
      ctx.fillRect(sx, sy, sz, sz);
    }
    const nightGlow = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, moonR * 4.4);
    nightGlow.addColorStop(0, 'rgba(224, 242, 254, 0.36)');
    nightGlow.addColorStop(0.5, 'rgba(99, 102, 241, 0.14)');
    nightGlow.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = nightGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.4, 0, Math.PI * 2);
    ctx.fill();
    // Crescent moon silhouette
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = theme.skyTop;
    ctx.beginPath();
    ctx.arc(moonX + moonR * 0.42, moonY - moonR * 0.16, moonR * 0.88, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (env === 'alien') {
    // ALIEN SHIP DEEP SPACE: Ringed Gas Giant Planet beyond viewport!
    const planetGlow = ctx.createRadialGradient(moonX, moonY, 16, moonX, moonY, moonR * 4.5);
    planetGlow.addColorStop(0, 'rgba(56, 189, 248, 0.34)');
    planetGlow.addColorStop(0.55, 'rgba(168, 85, 247, 0.16)');
    planetGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = planetGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(moonX, moonY);
    const pGrad = ctx.createLinearGradient(-moonR, -moonR, moonR, moonR);
    pGrad.addColorStop(0, '#67e8f9');
    pGrad.addColorStop(0.55, '#1d4ed8');
    pGrad.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(0, 0, moonR * 1.12, 0, Math.PI * 2);
    ctx.fill();
    // Tilted luminous planetary rings
    ctx.rotate(-0.28);
    ctx.strokeStyle = 'rgba(165, 243, 252, 0.65)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(0, 0, moonR * 2.15, moonR * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(232, 121, 249, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, moonR * 2.5, moonR * 0.52, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (env === 'mirror_cathedral') {
    // SHATTERED MIRROR CATHEDRAL SKY: Fractured Prism Moon & Prismatic Refraction Halos!
    ctx.save();
    const prismGlow = ctx.createRadialGradient(moonX, moonY, 12, moonX, moonY, moonR * 4.8);
    prismGlow.addColorStop(0, 'rgba(224, 242, 254, 0.45)');
    prismGlow.addColorStop(0.42, 'rgba(103, 232, 249, 0.2)');
    prismGlow.addColorStop(0.72, 'rgba(244, 114, 182, 0.14)');
    prismGlow.addColorStop(1, 'rgba(15, 10, 34, 0)');
    ctx.fillStyle = prismGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.8, 0, Math.PI * 2);
    ctx.fill();

    // Rotating prismatic refraction rings
    ctx.strokeStyle = 'rgba(103, 232, 249, 0.32)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 1.65 + Math.sin(engine.time * 1.8) * 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 114, 182, 0.24)';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 2.25 - Math.sin(engine.time * 1.4) * 3, 0, Math.PI * 2);
    ctx.stroke();

    // Shattered crescent-crystal moon fragments
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    // Sharp prism fracture fissure splitting the moon
    ctx.strokeStyle = '#0b081b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(moonX - moonR * 0.7, moonY - moonR * 0.65);
    ctx.lineTo(moonX + moonR * 0.1, moonY);
    ctx.lineTo(moonX - moonR * 0.2, moonY + moonR * 0.85);
    ctx.moveTo(moonX + moonR * 0.1, moonY);
    ctx.lineTo(moonX + moonR * 0.85, moonY - moonR * 0.25);
    ctx.stroke();
    ctx.restore();
  } else if (env !== 'frost') {
    const moonGlow = ctx.createRadialGradient(moonX, moonY, 14, moonX, moonY, moonR * 4.2);
    moonGlow.addColorStop(0, `${theme.moonColor}4a`);
    moonGlow.addColorStop(1, `${theme.moonColor}00`);
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = theme.moonColor;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
  }

  if (stage.isCamp) {
    drawCampCastleSilhouette(ctx, engine.camera.x, viewportW, viewportH);
  } else {
    drawRoomParallax(ctx, stage, engine.camera.x, viewportW, viewportH, engine.time, frostStyle);
  }

  // 2. World Space Transform (Zoom + Impact Zoom-Punch + Camera + Shake)
  const effectiveZoom = tuning.zoom * (1 + engine.cameraZoomPunch * (tuning.zoomPunchMult ?? 1));
  ctx.save();
  ctx.translate(
    Math.round(viewportW / 2 + engine.camera.offsetX),
    Math.round(viewportH / 2 + engine.camera.offsetY)
  );
  ctx.scale(effectiveZoom, effectiveZoom);
  ctx.translate(-engine.camera.x, -engine.camera.y);

  if (stage.isCamp) {
    drawCampScenery(ctx, stage.floorY);
  } else {
    drawRoomArchitecture(ctx, stage, engine.time, frostStyle);
    if (!stage.isBigBossRoom && !stage.isTraversalRoom) {
      drawBossGateMarker(ctx, stage.bossZoneStartX, theme, stage.floorY);
    }
  }

  for (const torch of stage.torches) {
    drawTorch(ctx, torch, engine.time);
  }

  drawSoftPlatformSupports(ctx, engine.platforms, stage);

  for (const plat of engine.platforms) {
    drawPlatformTile(
      ctx,
      plat,
      theme,
      engine.crumbleStates.get(plat.id),
      engine.time,
      stage.environment,
      stage.corruptionStage ?? stage.roomNumber ?? 1,
      frostStyle
    );
  }

  // Breakable Secret Walls (cracked masonry with subtle golden/violet fracture glint)
  for (const sw of engine.secretWalls) {
    drawSecretWall(ctx, sw, engine.time);
  }

  // Prism Striker Crystalline Glass Walls (Evolving 1-to-4-Wall Bounce Box Machine!)
  for (const gw of engine.glassWalls) {
    const fade = Math.min(1, gw.life / 0.8);
    const flashAlpha = gw.flashTimer > 0 ? 0.55 : 0;
    ctx.save();
    ctx.globalAlpha = fade;
    // Outer crystalline glow
    ctx.fillStyle = gw.flashTimer > 0 ? '#ffffff' : gw.color;
    ctx.globalAlpha = fade * (0.28 + flashAlpha * 0.5);
    ctx.fillRect(gw.x - 4, gw.y - 4, gw.w + 8, gw.h + 8);
    // Translucent glass pane core
    ctx.globalAlpha = fade * (0.48 + flashAlpha * 0.4);
    ctx.fillStyle = gw.flashTimer > 0 ? '#e0f2fe' : gw.color;
    ctx.fillRect(gw.x, gw.y, gw.w, gw.h);
    // Crisp bright prism edge border
    ctx.globalAlpha = fade * 0.95;
    ctx.strokeStyle = gw.flashTimer > 0 ? '#ffffff' : '#cffafe';
    ctx.lineWidth = gw.flashTimer > 0 ? 3 : 2;
    ctx.strokeRect(gw.x, gw.y, gw.w, gw.h);
    // Specular glass sheen diagonal streaks
    ctx.strokeStyle = 'rgba(255,255,255,0.65)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    if (gw.orientation === 'vertical') {
      for (let sy = gw.y + 18; sy < gw.y + gw.h - 14; sy += 34) {
        ctx.moveTo(gw.x + 2, sy);
        ctx.lineTo(gw.x + gw.w - 2, sy - 12);
      }
    } else {
      for (let sx = gw.x + 20; sx < gw.x + gw.w - 14; sx += 38) {
        ctx.moveTo(sx, gw.y + 2);
        ctx.lineTo(sx - 12, gw.y + gw.h - 2);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  // High-Road Hanging Fire Braziers (Snap chains to drop fiery AoE onto enemies below!)
  for (const brazier of engine.hangingBraziers) {
    const nearP =
      brazier.state === 'hanging' &&
      Math.hypot(engine.player.x - brazier.x, engine.player.y - 28 - brazier.y) < 110;
    drawHangingBrazier(ctx, brazier, engine.time, nearP);
  }

  // Persistent Room Blood Splatters on Stone & Platforms
  for (const stain of engine.bloodStains) {
    ctx.save();
    ctx.globalAlpha = stain.alpha;
    ctx.fillStyle = stain.color;
    ctx.beginPath();
    ctx.ellipse(stain.x, stain.y + 1.5, stain.width * 0.5, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  for (const spot of stage.hidingSpots) {
    drawHidingSpotBack(ctx, spot);
  }

  // In Camp, draw the crackling fireplace behind the characters standing in front of the fire!
  if (stage.isCamp) {
    drawCampfire(ctx, CAMP_FIRE_X, stage.floorY, engine.time);
  }
  if (stage.raidId === 'weeping_necropolis') {
    drawNecropolisWorldSetpieces(ctx, stage, engine.time, engine.player.x, engine.player.y);
  }
  if (stage.raidId === 'brimstone_sanctum') {
    drawBrimstoneWorldSetpieces(ctx, stage, engine.time);
  }

  const nearby = engine.getNearbyInteractable();
  for (const item of engine.interactables) {
    drawInteractable(
      ctx,
      item,
      nearby?.id === item.id,
      engine.time,
      engine.player.characterId,
      tuning.playerScale
    );
  }

  // World Pickups (Gold Coins, HP/MP Goblets, Scattered Map Relics & Mythic Boss Charms!)
  for (const pickup of engine.pickups) {
    drawWorldPickup(ctx, pickup, engine.time);
  }

  for (const cloud of engine.gasClouds) {
    drawGasCloud(ctx, cloud, engine.time);
  }

  for (const hazard of engine.groundHazards) {
    drawGroundHazard(ctx, hazard, engine.time);
  }

  for (const enemy of engine.enemies) {
    if (enemy.dead) continue;

    // Subtle readable patrol vision cone for unalerted enemies (and unaware bosses in Assassination / Shadow Contract!)
    const assMode = engine.isAssassinationMode();
    const espMode = Boolean(engine.espionage?.active);
    if (!enemy.alerted && (!enemy.isBoss || assMode || espMode) && !stage.isCamp) {
      const visionScale = enemy.isBoss
        ? 1.0
        : Math.min(
            1.5,
            0.65 + (engine.getRaidOrderTier() - 1) * 0.18 + Math.max(0, stage.roomNumber - 1) * 0.05
          );
      const baseRange = enemy.isBoss ? Math.max(enemy.visionRange || 200, 220) : enemy.visionRange;
      const espSabotageMult = espMode
        ? Math.max(0.65, 1 - (engine.espionage?.sabotagesDone ?? 0) * 0.15)
        : 1.0;
      let coneLen = espMode
        ? Math.max(82, Math.min(195, baseRange * 0.58 * espSabotageMult))
        : assMode
          ? Math.max(155, Math.min(480, baseRange * visionScale * 1.65))
          : Math.max(95, Math.min(340, baseRange * visionScale));
      if (espMode) {
        coneLen = engine.getEspionageVisionClipDist(enemy, coneLen);
      }
      // Tight, narrow sightlines in Shadow Contract & Assassination Mode
      const halfSpread = espMode ? 20 : assMode ? 24 : 34;
      const eyeY = enemy.y - enemy.baseH * tuning.enemyScale * 0.68;
      const tipX = enemy.x + enemy.facing * coneLen;
      ctx.save();
      const coneGrad = ctx.createLinearGradient(enemy.x, eyeY, tipX, eyeY);
      if (enemy.isBoss) {
        coneGrad.addColorStop(0, 'rgba(244, 63, 94, 0.22)');
        coneGrad.addColorStop(0.75, 'rgba(244, 63, 94, 0.10)');
        coneGrad.addColorStop(1, 'rgba(244, 63, 94, 0)');
      } else if (espMode) {
        coneGrad.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
        coneGrad.addColorStop(0.75, 'rgba(251, 146, 60, 0.11)');
        coneGrad.addColorStop(1, 'rgba(251, 146, 60, 0.02)');
      } else if (assMode) {
        coneGrad.addColorStop(0, 'rgba(251, 146, 60, 0.19)');
        coneGrad.addColorStop(0.75, 'rgba(251, 191, 36, 0.09)');
        coneGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      } else {
        coneGrad.addColorStop(0, 'rgba(251, 191, 36, 0.14)');
        coneGrad.addColorStop(0.75, 'rgba(251, 191, 36, 0.06)');
        coneGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
      }
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(enemy.x, eyeY);
      ctx.lineTo(tipX, eyeY - halfSpread);
      ctx.lineTo(tipX, eyeY + halfSpread);
      ctx.closePath();
      ctx.fill();
      if (assMode || espMode) {
        ctx.strokeStyle = enemy.isBoss ? 'rgba(251, 113, 133, 0.34)' : 'rgba(251, 191, 36, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(enemy.x, eyeY);
        ctx.lineTo(tipX, eyeY - halfSpread);
        ctx.moveTo(enemy.x, eyeY);
        ctx.lineTo(tipX, eyeY + halfSpread);
        ctx.stroke();
      }
      ctx.restore();
    }

    drawEnemySprite(ctx, enemy, tuning.enemyScale, tuning.assassinationEnabled);

    // Pulsing EXECUTE reticle when player can land a Backstab, Ambush, or Vertical Drop-Assassination!
    const allowBossExec = assMode && !enemy.alerted;
    const isBehindUnalerted =
      !enemy.alerted &&
      (!enemy.isBoss || allowBossExec) &&
      (engine.player.x - enemy.x) * enemy.facing < 22 &&
      Math.hypot(engine.player.x - enemy.x, engine.player.y - enemy.y) < 235;
    const isAboveDropTarget =
      !enemy.alerted &&
      (!enemy.isBoss || allowBossExec) &&
      engine.player.y < enemy.y - 34 &&
      Math.abs(engine.player.x - enemy.x) < 145;
    const isStealthAmbush =
      (engine.player.isHidden || engine.player.ambushTimer > 0) &&
      (!enemy.isBoss || allowBossExec) &&
      Math.hypot(engine.player.x - enemy.x, engine.player.y - enemy.y) < 245;

    drawUnitStatuses(ctx, enemy.x, enemy.y - enemy.baseH * tuning.enemyScale - 18, enemyStatusPips(enemy));

    if (enemy.chillTimer && enemy.chillTimer > 0) {
      const ew = enemy.baseW * tuning.enemyScale;
      const eh = enemy.baseH * tuning.enemyScale;
      ctx.save();
      ctx.fillStyle = 'rgba(103, 232, 249, 0.22)';
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(enemy.x, enemy.y - eh * 0.5, ew * 0.58, eh * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (
      tuning.assassinationEnabled &&
      !stage.isCamp &&
      (isBehindUnalerted || isAboveDropTarget || isStealthAmbush)
    ) {
      drawExecutionMark(ctx, enemy, tuning.enemyScale, engine.time);
    }

    if ((enemy.markTimer ?? 0) > 0 && !enemy.dead) {
      drawDeathMark(ctx, enemy, tuning.enemyScale, engine.time, engine.fx.mobile ? 'tap' : '0');
    }
  }

  for (const seq of engine.bossDeathSequences) {
    drawBossDeathSequence(ctx, seq, engine.time);
  }

  // Assassin: brief crimson beam from the hero to a freshly branded foe.
  for (const mb of engine.markBeams) {
    const k = Math.max(0, mb.life / mb.maxLife);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    ctx.strokeStyle = `rgba(190, 18, 60, ${0.55 * k})`;
    ctx.lineWidth = 6 * k + 1;
    ctx.beginPath();
    ctx.moveTo(mb.x1, mb.y1);
    ctx.lineTo(mb.x2, mb.y2);
    ctx.stroke();
    ctx.strokeStyle = `rgba(254, 205, 211, ${0.9 * k})`;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();
  }

  for (const ghost of engine.afterimages) {
    drawAfterimage(
      ctx,
      ghost,
      engine.player.baseW,
      engine.player.baseH,
      engine.player.crouchBaseH,
      tuning.playerScale
    );
  }

  drawGrappleHook(ctx, engine.player, engine.player.grapple, tuning.playerScale);
  drawMinstrelEffects(ctx, engine.player, tuning.playerScale, engine.time);

  // Minstrel 8-way directional whip target reticle
  if (engine.minstrelAimAnchor) {
    drawMinstrelAimReticle(ctx, engine.minstrelAimAnchor, engine.time);
  }

  // Shadow Chain Momentum violet-crimson stealth aura around player
  if (engine.player.shadowChainTimer > 0) {
    const p = engine.player;
    const ph = (p.crouching ? p.crouchBaseH : p.baseH) * tuning.playerScale;
    const aura = ctx.createRadialGradient(p.x, p.y - ph * 0.5, 4, p.x, p.y - ph * 0.5, 44);
    aura.addColorStop(0, 'rgba(192, 132, 252, 0.32)');
    aura.addColorStop(0.55, 'rgba(244, 63, 94, 0.16)');
    aura.addColorStop(1, 'rgba(244, 63, 94, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(p.x, p.y - ph * 0.5, 44, 0, Math.PI * 2);
    ctx.fill();
  }

  if (tuning.fx?.affinityFx ?? true) {
    drawFxBehind(ctx, engine.fx, engine.player, tuning.playerScale, engine.time);
  }
  drawElementalPlayerAura(ctx, engine.player, tuning.playerScale, engine.time);
  drawAffinityZones(ctx, engine.affinityZones);
  if (engine.moba?.active) {
    drawMobaWorld(ctx, engine.moba, engine.time);
  }
  if (engine.enfo?.active) {
    drawEnfoWorld(ctx, engine.enfo, engine.time);
  }
  if (engine.expedition?.active) {
    drawExpeditionWorld(ctx, engine.expedition, engine.partyFighters, engine.interactables, engine.time);
  }
  if (engine.espionage?.active) {
    drawEspionageWorld(
      ctx,
      engine.espionage,
      engine.enemies,
      engine.interactables,
      engine.partyFighters,
      engine.player,
      engine.time
    );
  }
  if (engine.arenaActive) {
    drawArenaRelicPedestal(ctx, stage.worldWidth * 0.5, stage.floorY - 266, engine.time);
  }
  for (const ally of engine.phantomAllies) {
    drawPhantomAlly(ctx, ally, tuning.playerScale, engine.time);
  }
  for (const fighter of engine.partyFighters) {
    if ((engine.moba?.active || engine.enfo?.active) && !fighter.alive) continue;
    drawPartyFighter(ctx, fighter, engine.player, tuning.playerScale, engine.time, engine.arenaActive);
  }
  const localRespawning =
    (engine.moba?.active && engine.moba.playerRespawnTimer > 0) ||
    (engine.enfo?.active && engine.enfo.playerRespawnTimer > 0);
  if (!localRespawning) {
    drawPlayerSprite(ctx, engine.player, tuning.playerScale);
  }
  if (engine.getCoopPartySize() > 1 || engine.moba?.active || engine.enfo?.active) {
    const p = engine.player;
    if (!localRespawning) {
      const ph = (p.crouching ? p.crouchBaseH : p.baseH) * tuning.playerScale;
      const localSlot = engine.coopMembers.find((m) => m.isLocal)?.slotIndex ?? 0;
      ctx.save();
      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.strokeStyle = '#07090f';
      ctx.lineWidth = 3;
      const tag = engine.moba?.active || engine.enfo?.active
        ? `[BLUE] ${engine.localPlayerName || 'YOU'}`
        : `P${localSlot + 1} · ${engine.localPlayerName || 'YOU'}`;
      ctx.strokeText(tag, p.x, p.y - ph - 22);
      ctx.fillStyle = '#38bdf8';
      ctx.fillText(tag, p.x, p.y - ph - 22);
      ctx.restore();
    }
  }
  {
    const p = engine.player;
    const ph = (p.crouching ? p.crouchBaseH : p.baseH) * tuning.playerScale;
    drawUnitStatuses(ctx, p.x, p.y - ph - 16, playerStatusPips(p));
  }
  drawWeaponAttack(ctx, engine.player, tuning.playerScale, engine.effectiveTuning?.attackRange ?? tuning.attackRange);
  drawFxFront(ctx, engine.fx, engine.player, engine.enemies, tuning, engine.time);

  for (const spot of stage.hidingSpots) {
    const inside =
      engine.player.isHidden &&
      engine.player.x >= spot.x &&
      engine.player.x <= spot.x + spot.w &&
      engine.player.y >= spot.y - spot.h &&
      engine.player.y <= spot.y + 10;
    drawHidingSpotFront(ctx, spot, inside);
  }

  for (const ring of engine.shockwaves) {
    drawShockwaveRing(ctx, ring);
  }

  for (const arc of engine.elementalArcs) {
    drawElementalArc(ctx, arc);
  }

  for (const trap of engine.trashTraps) {
    const pct = Math.max(0, Math.min(1, trap.timer / Math.max(0.1, trap.maxTimer)));
    const urgent = trap.timer < 0.65;
    const pulse = 0.5 + 0.5 * Math.sin(engine.time * (urgent ? 26 : 10));
    ctx.save();
    ctx.translate(trap.x, trap.y - 8);

    // Detonation countdown ring
    ctx.strokeStyle = urgent ? `rgba(239, 68, 68, ${0.65 + pulse * 0.35})` : 'rgba(163, 230, 53, 0.72)';
    ctx.lineWidth = urgent ? 3 : 2;
    ctx.beginPath();
    ctx.arc(0, 0, 16 + (1 - pct) * 8, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * pct);
    ctx.stroke();

    // Trashy trap body (4 scrap variants)
    ctx.fillStyle = trap.variant === 0 ? '#78350f' : trap.variant === 1 ? '#475569' : trap.variant === 2 ? '#365314' : '#7f1d1d';
    ctx.fillRect(-11, -7, 22, 13);
    ctx.strokeStyle = urgent ? '#fef08a' : '#a3e635';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(-11, -7, 22, 13);

    // Blinking fuse LED / spark tip
    ctx.fillStyle = urgent && pulse > 0.5 ? '#ef4444' : '#fde047';
    ctx.beginPath();
    ctx.arc(0, -8, urgent ? 4 : 3, 0, Math.PI * 2);
    ctx.fill();

    // Tiny countdown number
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = urgent ? '#fca5a5' : '#ecfccb';
    ctx.fillText(`${trap.timer.toFixed(1)}s`, 0, -16);
    ctx.restore();
  }

  for (const proj of engine.projectiles) {
    drawProjectile(ctx, proj);
  }

  for (const pt of engine.particles) {
    const alpha = Math.max(0, pt.life / pt.maxLife);
    if (pt.kind === 'sparkle') {
      drawSparkleParticle(ctx, pt.x, pt.y, pt.size, pt.color, pt.rotation, alpha);
    } else if (pt.kind === 'blood') {
      const spd = Math.hypot(pt.vx, pt.vy);
      const ang = Math.atan2(pt.vy, pt.vx);
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha * 1.4);
      ctx.translate(pt.x, pt.y);
      ctx.rotate(ang);
      ctx.fillStyle = pt.color;
      const len = Math.max(pt.size, Math.min(pt.size * 3.4, spd * 0.026));
      ctx.beginPath();
      ctx.ellipse(0, 0, len, pt.size * 0.56, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pt.kind === 'blood_mist') {
      ctx.save();
      ctx.globalAlpha = alpha * 0.55;
      ctx.fillStyle = pt.color;
      const r = pt.size * (1.7 - alpha * 0.7);
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pt.kind === 'energy_wisp') {
      ctx.save();
      ctx.globalAlpha = Math.min(1, alpha * 1.3);
      const glow = ctx.createRadialGradient(pt.x, pt.y, 1, pt.x, pt.y, pt.size * 2.4);
      glow.addColorStop(0, '#ffffff');
      glow.addColorStop(0.45, pt.color);
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * 2.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = pt.color;
      ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
      ctx.restore();
    }
  }

  // Razor-Sharp Anime Slash Cut Lines (Kills, Crits, Assassinations!)
  for (const sl of engine.slashLines) {
    const p = Math.max(0, sl.life / sl.maxLife);
    ctx.save();
    ctx.translate(sl.x, sl.y);
    ctx.rotate(sl.angle);
    ctx.globalAlpha = Math.min(1, p * 1.6);
    const halfLen = sl.length * (1.15 - p * 0.25);
    const halfW = sl.width * (0.25 + p * 0.75);

    ctx.fillStyle = sl.color;
    ctx.beginPath();
    ctx.moveTo(-halfLen, 0);
    ctx.lineTo(0, -halfW);
    ctx.lineTo(halfLen, 0);
    ctx.lineTo(0, halfW);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = sl.coreColor;
    ctx.beginPath();
    ctx.moveTo(-halfLen * 0.85, 0);
    ctx.lineTo(0, -halfW * 0.36);
    ctx.lineTo(halfLen * 0.85, 0);
    ctx.lineTo(0, halfW * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  for (const dn of engine.damageNumbers) {
    const alpha = Math.min(1, (dn.life / dn.maxLife) * 1.45);
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.textAlign = 'center';

    if (dn.subtext) {
      ctx.font = `700 ${Math.round(10 * dn.scale)}px "Cinzel", serif`;
      ctx.fillStyle = dn.color;
      ctx.fillText(dn.subtext, dn.x, dn.y - 16 * dn.scale);
    }

    ctx.font = `700 ${Math.round(17 * dn.scale)}px "JetBrains Mono", monospace`;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#080a10';
    ctx.strokeText(dn.text, dn.x, dn.y);
    ctx.fillStyle = dn.color;
    ctx.fillText(dn.text, dn.x, dn.y);
    ctx.restore();
  }

  if (tuning.showCameraGuide) {
    ctx.save();
    ctx.strokeStyle = 'rgba(229, 169, 60, 0.45)';
    ctx.lineWidth = 1.5 / tuning.zoom;
    ctx.setLineDash([6 / tuning.zoom, 4 / tuning.zoom]);
    ctx.strokeRect(
      engine.camera.targetX - tuning.cameraDeadzoneX,
      engine.camera.anchorY - tuning.cameraDeadzoneY,
      tuning.cameraDeadzoneX * 2,
      tuning.cameraDeadzoneY * 2
    );
    ctx.restore();
  }

  // World-space Dramatic Impact Flash-Freeze Slash Cross (Critical / Assassination!)
  if (engine.impactBurstTimer > 0 && engine.impactBurstMax > 0) {
    const p = Math.max(0, engine.impactBurstTimer / engine.impactBurstMax);
    const sc = engine.impactBurstScale * (1.28 - p * 0.22);
    const bx = engine.impactBurstX;
    const by = engine.impactBurstY;

    ctx.save();
    ctx.translate(bx, by);
    ctx.globalAlpha = Math.min(1, p * 1.45);

    const flashGlow = ctx.createRadialGradient(0, 0, 4, 0, 0, 74 * sc);
    flashGlow.addColorStop(0, '#ffffff');
    flashGlow.addColorStop(0.35, engine.impactBurstColor);
    flashGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = flashGlow;
    ctx.beginPath();
    ctx.arc(0, 0, 74 * sc, 0, Math.PI * 2);
    ctx.fill();

    // Diagonal Anime Critical Slash Cross
    for (const ang of [-0.52, 0.58]) {
      ctx.save();
      ctx.rotate(ang);
      ctx.fillStyle = engine.impactBurstColor;
      ctx.beginPath();
      ctx.moveTo(-98 * sc, 0);
      ctx.lineTo(0, -11 * sc * p);
      ctx.lineTo(98 * sc, 0);
      ctx.lineTo(0, 11 * sc * p);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.moveTo(-76 * sc, 0);
      ctx.lineTo(0, -4.5 * sc * p);
      ctx.lineTo(76 * sc, 0);
      ctx.lineTo(0, 4.5 * sc * p);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  ctx.restore();

  // 2A-00. Khaz-Vaelor Corrupted Mines: Progressive Subterranean Darkness & Humid Cavern Mist (Depths 1 -> 5; skipped outdoors)
  if (stage.environment === 'dwarven_mines' && !stage.isCamp && !stage.khazExterior) {
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
    ctx.save();

    // Subtle humid mist creeping along the bottom edge of the viewport in damp lower shafts (Depths 2-4)
    if (depth >= 2 && depth <= 4) {
      const mistH = viewportH * (depth === 2 ? 0.24 : depth === 3 ? 0.34 : 0.38);
      const mistGrad = ctx.createLinearGradient(0, viewportH - mistH, 0, viewportH);
      const mistAlpha = depth === 2 ? 0.14 : depth === 3 ? 0.22 : 0.26;
      const mistRgb = depth === 2 ? '110, 140, 175' : depth === 3 ? '122, 92, 185' : '118, 42, 168';
      mistGrad.addColorStop(0, `rgba(${mistRgb}, 0)`);
      mistGrad.addColorStop(1, `rgba(${mistRgb}, ${mistAlpha})`);
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, viewportH - mistH, viewportW, mistH);
    }

    // Progressive subterranean cavern darkness vignette — center stays crystal clear for crisp combat visibility!
    const edgeAlpha = [0.14, 0.25, 0.36, 0.48, 0.54][depth - 1];
    const edgeRgb = depth === 1 ? '16, 12, 8' : depth === 2 ? '10, 11, 20' : depth === 3 ? '10, 6, 22' : '7, 2, 14';
    const pulse = depth === 5 ? 0.92 + Math.sin(engine.time * 2.4) * 0.08 : 1;
    const mineVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * (0.42 - (depth - 1) * 0.025),
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.78
    );
    mineVig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    mineVig.addColorStop(0.68, `rgba(${edgeRgb}, ${edgeAlpha * 0.35 * pulse})`);
    mineVig.addColorStop(1, `rgba(${edgeRgb}, ${edgeAlpha * pulse})`);
    ctx.fillStyle = mineVig;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Heartstone Vault faint arcane magenta outer halo pulse
    if (depth === 5) {
      const auraPulse = 0.06 + Math.sin(engine.time * 2.8) * 0.03;
      const coreHalo = ctx.createRadialGradient(
        viewportW / 2,
        viewportH * 0.38,
        20,
        viewportW / 2,
        viewportH * 0.38,
        Math.max(viewportW, viewportH) * 0.6
      );
      coreHalo.addColorStop(0, `rgba(217, 70, 239, ${auraPulse})`);
      coreHalo.addColorStop(1, 'rgba(217, 70, 239, 0)');
      ctx.fillStyle = coreHalo;
      ctx.fillRect(0, 0, viewportW, viewportH);
    }
    ctx.restore();
  }

  // 2A-00b. Dragon Crane · Bone-Cove: Progressive Sea-Cave Mist, Ossuary Darkness & Slumbering Wyrm Breath (Depths 1 -> 5; skipped outdoors)
  if (stage.environment === 'dragon' && !stage.isCamp && !stage.dragonExterior) {
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
    ctx.save();

    // Sea-cave & cemetery mist drifting along lower viewport (Depths 1-4)
    if (depth >= 1 && depth <= 4) {
      const mistH = viewportH * (depth === 1 ? 0.2 : depth === 2 ? 0.28 : depth === 3 ? 0.34 : 0.38);
      const mistGrad = ctx.createLinearGradient(0, viewportH - mistH, 0, viewportH);
      const mistAlpha = depth === 1 ? 0.12 : depth === 2 ? 0.18 : depth === 3 ? 0.23 : 0.25;
      const mistRgb = depth <= 2 ? '45, 168, 152' : depth === 3 ? '24, 128, 108' : '120, 48, 42';
      mistGrad.addColorStop(0, `rgba(${mistRgb}, 0)`);
      mistGrad.addColorStop(1, `rgba(${mistRgb}, ${mistAlpha})`);
      ctx.fillStyle = mistGrad;
      ctx.fillRect(0, viewportH - mistH, viewportW, mistH);
    }

    // Progressive cove cavern darkness vignette (keeps center crisp for action!)
    const edgeAlpha = [0.14, 0.24, 0.35, 0.46, 0.52][depth - 1];
    const edgeRgb = depth === 1 ? '8, 22, 26' : depth === 2 ? '6, 18, 22' : depth === 3 ? '7, 14, 18' : '12, 5, 10';
    const breathPulse = depth === 5 ? 0.9 + Math.sin(engine.time * 1.45) * 0.1 : 1;
    const coveVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * (0.43 - (depth - 1) * 0.024),
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.78
    );
    coveVig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    coveVig.addColorStop(0.68, `rgba(${edgeRgb}, ${edgeAlpha * 0.36 * breathPulse})`);
    coveVig.addColorStop(1, `rgba(${edgeRgb}, ${edgeAlpha * breathPulse})`);
    ctx.fillStyle = coveVig;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Depth 5 (Ancient Slumbering Lair): Slow breathing emerald-amber dragon aura
    if (depth === 5) {
      const dragonBreath = 0.055 + Math.sin(engine.time * 1.45) * 0.035;
      const lairGlow = ctx.createRadialGradient(
        viewportW * 0.54,
        viewportH * 0.44,
        24,
        viewportW * 0.54,
        viewportH * 0.44,
        Math.max(viewportW, viewportH) * 0.58
      );
      lairGlow.addColorStop(0, `rgba(245, 158, 11, ${dragonBreath})`);
      lairGlow.addColorStop(0.5, `rgba(16, 185, 129, ${dragonBreath * 0.7})`);
      lairGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = lairGlow;
      ctx.fillRect(0, 0, viewportW, viewportH);
    }
    ctx.restore();
  }

  // 2A-0. Shattered Mirror Cathedral Atmospheric Prism Vignette & Corner Crystal Glints
  if (engine.isCursedChamber) {
    const pulse = 0.84 + Math.sin(engine.time * 3.0) * 0.16;
    ctx.save();
    const cursedVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * 0.28,
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.74
    );
    cursedVig.addColorStop(0, 'rgba(103, 232, 249, 0.01)');
    cursedVig.addColorStop(0.66, `rgba(126, 34, 206, ${0.11 * pulse})`);
    cursedVig.addColorStop(1, `rgba(15, 23, 56, ${0.42 * pulse})`);
    ctx.fillStyle = cursedVig;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Subtle crystalline mirror crack glints at screen corners
    ctx.strokeStyle = `rgba(186, 230, 253, ${0.22 * pulse})`;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 42);
    ctx.lineTo(36, 18);
    ctx.lineTo(74, 0);
    ctx.moveTo(viewportW, 48);
    ctx.lineTo(viewportW - 38, 22);
    ctx.lineTo(viewportW - 82, 0);
    ctx.stroke();
    ctx.restore();
  }

  // 2A. Eclipse Hourglass Time-Freeze Arcane Overlay!
  if (engine.eclipseFreezeTimer > 0) {
    const ep = Math.min(1, engine.eclipseFreezeTimer / 0.8);
    ctx.save();
    const timeVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * 0.2,
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.72
    );
    timeVig.addColorStop(0, `rgba(192, 132, 252, ${0.06 * ep})`);
    timeVig.addColorStop(0.65, `rgba(88, 28, 135, ${0.22 * ep})`);
    timeVig.addColorStop(1, `rgba(15, 5, 32, ${0.58 * ep})`);
    ctx.fillStyle = timeVig;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Subtle spinning golden-violet eclipse clock ring around viewport center
    ctx.translate(viewportW / 2, viewportH / 2);
    ctx.strokeStyle = `rgba(216, 180, 254, ${0.26 * ep})`;
    ctx.lineWidth = 2;
    ctx.setLineDash([12, 10]);
    ctx.rotate(engine.time * 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, Math.min(viewportW, viewportH) * 0.42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  // 2A-2. Minstrel Whip-Zip Tactical Slow-Motion Rose-Gold Vignette
  if (engine.player.minstrelZipActive) {
    ctx.save();
    const slowVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * 0.26,
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.72
    );
    slowVig.addColorStop(0, 'rgba(244, 114, 182, 0.03)');
    slowVig.addColorStop(0.7, 'rgba(190, 24, 93, 0.14)');
    slowVig.addColorStop(1, 'rgba(24, 6, 20, 0.44)');
    ctx.fillStyle = slowVig;
    ctx.fillRect(0, 0, viewportW, viewportH);
    ctx.restore();
  }

  // 2B. Screen-Space Impact Flash-Freeze & Anime Execution Impact Frame!
  if (engine.impactFrameTimer > 0) {
    const fp = Math.min(1, engine.impactFrameTimer / 0.085);
    ctx.save();
    // High-contrast dramatic crimson-noir flash border & anime radial focus lines!
    const focusVig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * 0.18,
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.68
    );
    focusVig.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
    focusVig.addColorStop(0.55, 'rgba(136, 19, 55, 0.28)');
    focusVig.addColorStop(1, 'rgba(7, 4, 10, 0.82)');
    ctx.fillStyle = focusVig;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Crisp radial anime action focus lines around edges
    ctx.strokeStyle = engine.impactBurstColor;
    ctx.globalAlpha = fp * 0.55;
    ctx.lineWidth = 2;
    const cx = viewportW / 2;
    const cy = viewportH / 2;
    const maxR = Math.hypot(cx, cy);
    for (let i = 0; i < 20; i++) {
      const a = (i * Math.PI * 2) / 20 + 0.13;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (maxR * 0.52), cy + Math.sin(a) * (maxR * 0.52));
      ctx.lineTo(cx + Math.cos(a) * maxR, cy + Math.sin(a) * maxR);
      ctx.stroke();
    }
    ctx.restore();
  }

  const flashMult = tuning.flashMult ?? 1;
  if (engine.screenFlashAlpha * flashMult > 0.005) {
    ctx.save();
    ctx.globalAlpha = Math.min(0.68, engine.screenFlashAlpha * flashMult);
    ctx.fillStyle = engine.screenFlashColor;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // High-contrast dramatic rim framing during big flash-freezes
    if (engine.screenFlashAlpha > 0.22) {
      const vig = ctx.createRadialGradient(
        viewportW / 2,
        viewportH / 2,
        Math.min(viewportW, viewportH) * 0.25,
        viewportW / 2,
        viewportH / 2,
        Math.max(viewportW, viewportH) * 0.72
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(8,10,16,0.55)');
      ctx.globalAlpha = Math.min(0.7, engine.screenFlashAlpha * flashMult * 1.4);
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, viewportW, viewportH);
    }
    ctx.restore();
  }

  if (engine.player.statusBlindTimer > 0) {
    ctx.save();
    const vig = ctx.createRadialGradient(
      viewportW / 2,
      viewportH / 2,
      Math.min(viewportW, viewportH) * 0.18,
      viewportW / 2,
      viewportH / 2,
      Math.max(viewportW, viewportH) * 0.62
    );
    vig.addColorStop(0, 'rgba(20, 12, 32, 0.05)');
    vig.addColorStop(1, 'rgba(8, 6, 16, 0.72)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, viewportW, viewportH);
    ctx.restore();
  }

  // 3. Smooth Room / Camp Transition Curtain Fade
  if (engine.transitionAlpha > 0.005) {
    ctx.save();
    ctx.fillStyle = `rgba(7, 9, 15, ${Math.min(1, engine.transitionAlpha)})`;
    ctx.fillRect(0, 0, viewportW, viewportH);

    if (engine.transitionAlpha > 0.25 && engine.transitionLabel) {
      ctx.globalAlpha = Math.min(1, (engine.transitionAlpha - 0.25) / 0.6);
      ctx.textAlign = 'center';
      ctx.font = '700 22px "Cinzel", serif';
      ctx.fillStyle = '#e5a93c';
      ctx.fillText(engine.transitionLabel, viewportW / 2, viewportH / 2 - 8);
      if (engine.transitionSublabel) {
        ctx.font = '500 12px "JetBrains Mono", monospace';
        ctx.fillStyle = '#cbd5e1';
        ctx.fillText(engine.transitionSublabel, viewportW / 2, viewportH / 2 + 18);
      }
    }
    ctx.restore();
  }

  // Tuning v2: "freeze until key" badge (small, top-center so screenshots stay clean)
  if (engine.killFreezeHold) {
    ctx.save();
    ctx.font = '600 11px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    const label = 'FROZEN · press any key / tap to resume';
    const w = ctx.measureText(label).width + 18;
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = 'rgba(8,10,16,0.75)';
    ctx.fillRect(viewportW / 2 - w / 2, 8, w, 20);
    ctx.fillStyle = '#e5a93c';
    ctx.fillText(label, viewportW / 2, 22);
    ctx.restore();
  }
}

// ============================================================================
// DISTINCT PARALLAX LAYER PER ROOM (All 10 rooms have unmistakable identity!)
// ============================================================================
function drawRoomParallax(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  camX: number,
  viewportW: number,
  viewportH: number,
  time: number,
  frostStyle: 'moonlit_gothic' | 'crimson_eclipse' | 'astral_cathedral' = 'moonlit_gothic'
): void {
  const theme = stage.theme;
  const rn = stage.roomNumber;
  const env = stage.environment ?? 'castle';
  const isGoblin = env === 'goblin_camp';

  ctx.save();

  if (env === 'sand') {
    // SUN-SCORCHED DESERT PARALLAX: Blistering Heat-Haze, Looming Sun-Mirror Fortress Citadel, Pyramids, 3 Dune Layers & Scorching Sandstorm Streaks!
    const sandStage = Math.max(1, Math.min(5, rn || 1));
    const isSunset = sandStage === 4;
    const isSanctum = sandStage === 5;
    const heatIntensity = 0.65 + sandStage * 0.14;

    // 1. Far heat-hazed sandstone mesas, colossal stepped pyramids & gleaming sun-mirror citadel spires
    const farShift = -(camX * 0.05) % 620;
    const farFill = isSunset ? '#7c2d12' : isSanctum ? '#6b280e' : '#b46924';
    const farLit = isSunset ? 'rgba(253, 186, 116, 0.34)' : isSanctum ? 'rgba(255, 251, 235, 0.38)' : 'rgba(254, 249, 195, 0.30)';
    for (let x = farShift - 620; x < viewportW + 620; x += 620) {
      // Distant flat-topped sandstone fortress citadel & battlement mesa
      ctx.fillStyle = farFill;
      ctx.beginPath();
      ctx.moveTo(x - 10, viewportH * 0.78);
      ctx.lineTo(x + 28, viewportH * (sandStage >= 3 ? 0.46 : 0.56));
      ctx.lineTo(x + 162, viewportH * (sandStage >= 3 ? 0.46 : 0.56));
      ctx.lineTo(x + 210, viewportH * 0.78);
      ctx.closePath();
      ctx.fill();
      if (sandStage >= 2) {
        // Crenelated desert fortress parapet + gleaming golden solar-mirror spire
        const topY = viewportH * (sandStage >= 3 ? 0.46 : 0.56);
        for (let b = 0; b < 5; b++) {
          ctx.fillRect(x + 34 + b * 26, topY - 12, 14, 14);
        }
        // Gleaming sun-mirror disc catching the scorching sun!
        const glint = 0.55 + Math.sin(time * 3.8 + x * 0.01) * 0.35;
        ctx.fillStyle = `rgba(255, 253, 224, ${glint})`;
        ctx.beginPath();
        ctx.arc(x + 95, topY - 22, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Monumental desert pyramid with blinding sunlit right slope & golden capstone
      ctx.fillStyle = farFill;
      const peakY = viewportH * (isSanctum ? 0.24 : sandStage >= 4 ? 0.28 : 0.36);
      ctx.beginPath();
      ctx.moveTo(x + 185, viewportH * 0.78);
      ctx.lineTo(x + 335, peakY);
      ctx.lineTo(x + 485, viewportH * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = farLit;
      ctx.beginPath();
      ctx.moveTo(x + 335, peakY);
      ctx.lineTo(x + 376, viewportH * 0.78);
      ctx.lineTo(x + 485, viewportH * 0.78);
      ctx.closePath();
      ctx.fill();
      // Gleaming gilded pyramidion capstone reflecting solar beams!
      ctx.fillStyle = isSanctum ? 'rgba(255, 255, 235, 0.92)' : 'rgba(254, 240, 138, 0.76)';
      ctx.beginPath();
      ctx.moveTo(x + 335, peakY);
      ctx.lineTo(x + 354, peakY + 28);
      ctx.lineTo(x + 316, peakY + 28);
      ctx.closePath();
      ctx.fill();

      // Secondary distant pyramid & fortress solar obelisk
      ctx.fillStyle = farFill;
      ctx.beginPath();
      ctx.moveTo(x + 445, viewportH * 0.78);
      ctx.lineTo(x + 530, viewportH * 0.47);
      ctx.lineTo(x + 620, viewportH * 0.78);
      ctx.closePath();
      ctx.fill();
    }

    // 2. Blistering Shimmering Desert Heat-Haze Horizon Band
    const hazeGrad = ctx.createLinearGradient(0, viewportH * 0.4, 0, viewportH * 0.8);
    hazeGrad.addColorStop(0, 'rgba(254, 240, 138, 0)');
    hazeGrad.addColorStop(0.48, isSunset ? 'rgba(251, 146, 60, 0.32)' : isSanctum ? 'rgba(255, 251, 235, 0.42)' : 'rgba(254, 243, 199, 0.32)');
    hazeGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    ctx.fillStyle = hazeGrad;
    ctx.fillRect(0, viewportH * 0.4, viewportW, viewportH * 0.4);

    // Intensified waving heat-distortion mirage ribbons rising off the desert floor
    ctx.strokeStyle = isSunset ? 'rgba(254, 215, 170, 0.24)' : isSanctum ? 'rgba(255, 255, 240, 0.30)' : 'rgba(255, 251, 235, 0.24)';
    ctx.lineWidth = isSanctum ? 2.6 : 2.1;
    const hazeRows = isSanctum ? 7 : 5;
    for (let h = 0; h < hazeRows; h++) {
      const hy = viewportH * (0.48 + h * 0.048);
      ctx.beginPath();
      for (let hx = 0; hx <= viewportW; hx += 40) {
        const wy = hy + Math.sin(time * (3.6 + h * 0.25) + hx * 0.018 + h * 1.9) * (3.6 * heatIntensity);
        if (hx === 0) ctx.moveTo(hx, wy);
        else ctx.lineTo(hx, wy);
      }
      ctx.stroke();
    }

    // 3. Far Sweeping Golden Dune Sea (Layer 1)
    const dune0Shift = -(camX * 0.09) % 520;
    ctx.fillStyle = isSunset ? '#9a3412' : isSanctum ? '#b45309' : '#c97b28';
    ctx.beginPath();
    ctx.moveTo(-520, viewportH);
    for (let x = dune0Shift - 520; x <= viewportW + 520; x += 520) {
      ctx.quadraticCurveTo(x + 130, viewportH * 0.51, x + 260, viewportH * 0.62);
      ctx.quadraticCurveTo(x + 390, viewportH * 0.72, x + 520, viewportH * 0.57);
    }
    ctx.lineTo(viewportW + 520, viewportH);
    ctx.closePath();
    ctx.fill();

    // 4. Mid Rolling Sand Dunes with wind-carved sunlit crests (Layer 2)
    const dune1Shift = -(camX * 0.15) % 440;
    ctx.fillStyle = isSunset ? '#7c2d12' : isSanctum ? '#92400e' : '#b2621b';
    ctx.beginPath();
    ctx.moveTo(-440, viewportH);
    for (let x = dune1Shift - 440; x <= viewportW + 440; x += 440) {
      ctx.quadraticCurveTo(x + 105, viewportH * 0.58, x + 225, viewportH * 0.69);
      ctx.quadraticCurveTo(x + 335, viewportH * 0.78, x + 440, viewportH * 0.64);
    }
    ctx.lineTo(viewportW + 440, viewportH);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = isSunset ? 'rgba(253, 186, 116, 0.42)' : 'rgba(254, 240, 138, 0.52)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let x = dune1Shift - 440; x <= viewportW + 440; x += 440) {
      if (x === dune1Shift - 440) ctx.moveTo(x, viewportH * 0.64);
      ctx.quadraticCurveTo(x + 105, viewportH * 0.58, x + 225, viewportH * 0.69);
      ctx.quadraticCurveTo(x + 335, viewportH * 0.78, x + 440, viewportH * 0.64);
    }
    ctx.stroke();

    // 5. Foreground Sweeping Sun-Drenched Dunes (Layer 3)
    const dune2Shift = -(camX * 0.22) % 390;
    ctx.fillStyle = theme.parallaxColor;
    ctx.beginPath();
    ctx.moveTo(-390, viewportH);
    for (let x = dune2Shift - 390; x <= viewportW + 390; x += 390) {
      ctx.quadraticCurveTo(x + 95, viewportH * 0.66, x + 195, viewportH * 0.76);
      ctx.quadraticCurveTo(x + 295, viewportH * 0.84, x + 390, viewportH * 0.70);
    }
    ctx.lineTo(viewportW + 390, viewportH);
    ctx.closePath();
    ctx.fill();

    // Crisp blinding-gold rim highlight along foreground dunes
    ctx.strokeStyle = isSunset ? 'rgba(254, 215, 170, 0.52)' : 'rgba(255, 251, 235, 0.68)';
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    for (let x = dune2Shift - 390; x <= viewportW + 390; x += 390) {
      if (x === dune2Shift - 390) ctx.moveTo(x, viewportH * 0.70);
      ctx.quadraticCurveTo(x + 95, viewportH * 0.66, x + 195, viewportH * 0.76);
      ctx.quadraticCurveTo(x + 295, viewportH * 0.84, x + 390, viewportH * 0.70);
    }
    ctx.stroke();

    // 6. Active Blowing Desert Sandstorm Wisps & Rising Solar Heat Sparks!
    ctx.strokeStyle = isSunset ? 'rgba(254, 215, 170, 0.34)' : isSanctum ? 'rgba(255, 253, 230, 0.44)' : 'rgba(255, 251, 235, 0.38)';
    ctx.lineWidth = isSanctum ? 2.2 : 1.9;
    const wispCount = isSanctum ? 36 : 28;
    for (let i = 0; i < wispCount; i++) {
      const spd = (195 + (i % 5) * 44) * (isSanctum ? 1.25 : 1);
      const wx = ((i * 109 - time * spd) % (viewportW + 200) + (viewportW + 200)) % (viewportW + 200) - 100;
      const wy = viewportH * (0.20 + ((i * 41) % 72) / 100) + Math.sin(time * 2.8 + i) * 6;
      const wlen = 42 + (i % 4) * 24;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + wlen, wy + 3);
      ctx.stroke();
    }
    // Blazing sunlit sand motes & rising heat-embers
    for (let i = 0; i < (isSanctum ? 42 : 30); i++) {
      const mx = ((i * 83 - time * (125 + (i % 4) * 32)) % (viewportW + 60) + (viewportW + 60)) % (viewportW + 60) - 30;
      const my = ((viewportH - ((i * 59 + time * (isSanctum ? 52 : 26)) % (viewportH * 0.75))) + viewportH) % viewportH;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 255, 235, 0.68)' : 'rgba(253, 224, 71, 0.52)';
      ctx.fillRect(mx, my, i % 4 === 0 ? 3 : 2.2, i % 4 === 0 ? 3 : 2.2);
    }
    ctx.restore();
    return;
  }

  if (env === 'dwarven_mines') {
    // ── STAGE 1 EXTERIOR: IRONSPINE MOUNTAIN RANGE (Open Twilight Sky, Snow-Capped Peaks, Waterfalls & Pine Ridges!) ──
    if (stage.khazExterior) {
      // Crisp twilight mountain stars
      ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
      for (let s = 0; s < 28; s++) {
        const sx = ((s * 173 + 40) % viewportW);
        const sy = ((s * 67 + 18) % (viewportH * 0.42));
        const tw = 0.5 + 0.5 * Math.sin(time * 2.2 + s);
        ctx.globalAlpha = 0.3 + tw * 0.6;
        ctx.fillRect(sx, sy, s % 3 === 0 ? 2.4 : 1.6, s % 3 === 0 ? 2.4 : 1.6);
      }
      ctx.globalAlpha = 1;

      // Glowing alpine dusk moon behind distant peaks
      const moonX = viewportW * 0.72 - camX * 0.015;
      const moonY = viewportH * 0.2;
      const mg = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 110);
      mg.addColorStop(0, 'rgba(254, 243, 199, 0.85)');
      mg.addColorStop(0.38, 'rgba(251, 191, 36, 0.26)');
      mg.addColorStop(1, 'rgba(251, 191, 36, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 110, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fef9c3';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
      ctx.fill();

      // Far snow-capped mountain range silhouettes
      const farPeakShift = -(camX * 0.05) % 640;
      for (let x = farPeakShift - 640; x < viewportW + 640; x += 640) {
        ctx.fillStyle = '#25324a';
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 150, viewportH * 0.24);
        ctx.lineTo(x + 280, viewportH * 0.48);
        ctx.lineTo(x + 430, viewportH * 0.16);
        ctx.lineTo(x + 580, viewportH * 0.44);
        ctx.lineTo(x + 640, viewportH);
        ctx.closePath();
        ctx.fill();

        // Snow caps catching twilight glow
        ctx.fillStyle = 'rgba(226, 232, 240, 0.46)';
        ctx.beginPath();
        ctx.moveTo(x + 150, viewportH * 0.24);
        ctx.lineTo(x + 195, viewportH * 0.34);
        ctx.lineTo(x + 158, viewportH * 0.33);
        ctx.lineTo(x + 120, viewportH * 0.35);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 430, viewportH * 0.16);
        ctx.lineTo(x + 485, viewportH * 0.29);
        ctx.lineTo(x + 440, viewportH * 0.27);
        ctx.lineTo(x + 382, viewportH * 0.3);
        ctx.closePath();
        ctx.fill();
      }

      // Mid-ground granite ridges, shimmering mountain waterfalls & timber ore-cableway pylons
      const midPeakShift = -(camX * 0.12) % 480;
      for (let x = midPeakShift - 480; x < viewportW + 480; x += 480) {
        ctx.fillStyle = '#1b2436';
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 120, viewportH * 0.46);
        ctx.lineTo(x + 260, viewportH * 0.58);
        ctx.lineTo(x + 390, viewportH * 0.42);
        ctx.lineTo(x + 480, viewportH);
        ctx.closePath();
        ctx.fill();

        // Distant mountain waterfall ribbon cascading down cliff
        const wfPulse = 0.22 + Math.sin(time * 4 + x * 0.02) * 0.06;
        ctx.fillStyle = `rgba(186, 230, 253, ${wfPulse})`;
        ctx.fillRect(x + 124, viewportH * 0.5, 10, viewportH * 0.5);

        // Evergreen alpine pine ridge silhouettes
        ctx.fillStyle = '#111d29';
        for (let px = x + 20; px < x + 460; px += 46) {
          const ph = 44 + ((px * 13) % 34);
          const base = viewportH * 0.88;
          ctx.beginPath();
          ctx.moveTo(px, base - ph);
          ctx.lineTo(px + 18, base);
          ctx.lineTo(px - 18, base);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Gentle drifting alpine snow flurries & valley mist
      ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
      for (let m = 0; m < 26; m++) {
        const mx = ((m * 149 - camX * 0.16 - time * 18) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
        const my = ((m * 93 + time * 26) % (viewportH + 30)) - 15;
        ctx.fillRect(mx, my, 2.2, 2.2);
      }
      ctx.restore();
      return;
    }

    // KHAZ-VAELOR CORRUPTED MINES PARALLAX: Progressively darker, wetter, and more corrupted from Depth 1 -> 5!
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
    const dIdx = depth - 1;
    const stalactiteColors = ['#211a15', '#171424', '#110c21', '#090512', '#06020d'];
    const farShift = -(camX * 0.08) % 440;

    // ── Depth 5 Centerpiece: Colossal Floating Vaelite Heartstone Monolith & Shattered Wizard Seals ──
    if (depth === 5) {
      const cx = viewportW * 0.5;
      const cy = viewportH * 0.42;
      const pulse = 0.85 + Math.sin(time * 2.6) * 0.15;

      // Radial arcane energy halo behind the Heartstone
      const hGlow = ctx.createRadialGradient(cx, cy, 16, cx, cy, viewportH * 0.52);
      hGlow.addColorStop(0, `rgba(240, 171, 252, ${0.42 * pulse})`);
      hGlow.addColorStop(0.35, `rgba(168, 85, 247, ${0.24 * pulse})`);
      hGlow.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = hGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, viewportH * 0.52, 0, Math.PI * 2);
      ctx.fill();

      // Rotating ancient Blight-Wizard containment seal ring
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.18);
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.24 * pulse})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, 154, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.rotate(-time * 0.32);
      ctx.strokeStyle = `rgba(232, 121, 249, ${0.32 * pulse})`;
      ctx.beginPath();
      ctx.arc(0, 0, 118, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Shattered golden-iron prison chains radiating out to the cavern walls
      ctx.strokeStyle = 'rgba(180, 130, 80, 0.28)';
      ctx.lineWidth = 4;
      for (const [tx, ty] of [
        [0, viewportH * 0.12],
        [viewportW, viewportH * 0.15],
        [0, viewportH * 0.72],
        [viewportW, viewportH * 0.76],
      ]) {
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo((cx + tx) * 0.5, (cy + ty) * 0.5 + Math.sin(time * 1.4 + tx) * 10);
        ctx.lineTo(tx, ty);
        ctx.stroke();
      }

      // Colossal faceted Vaelite Heartstone crystal hovering & slowly breathing
      const floatY = Math.sin(time * 1.8) * 10;
      ctx.fillStyle = '#581c87';
      ctx.beginPath();
      ctx.moveTo(cx, cy - 110 + floatY);
      ctx.lineTo(cx + 52, cy - 22 + floatY);
      ctx.lineTo(cx + 34, cy + 96 + floatY);
      ctx.lineTo(cx, cy + 128 + floatY);
      ctx.lineTo(cx - 34, cy + 96 + floatY);
      ctx.lineTo(cx - 52, cy - 22 + floatY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(232, 121, 249, ${0.58 * pulse})`;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 96 + floatY);
      ctx.lineTo(cx + 30, cy - 14 + floatY);
      ctx.lineTo(cx, cy + 98 + floatY);
      ctx.lineTo(cx - 18, cy - 12 + floatY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = `rgba(255, 245, 255, ${0.72 * pulse})`;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 42 + floatY);
      ctx.lineTo(cx + 12, cy + floatY);
      ctx.lineTo(cx, cy + 44 + floatY);
      ctx.lineTo(cx - 12, cy + floatY);
      ctx.closePath();
      ctx.fill();
    }

    // ── Depth 4: Broken Millennia-Old Wizard Sealing Chains & Etched Arcane Wall Seals ──
    if (depth === 4) {
      const chainShift = -(camX * 0.1) % 520;
      ctx.strokeStyle = 'rgba(148, 120, 96, 0.25)';
      ctx.lineWidth = 5;
      for (let x = chainShift - 520; x < viewportW + 520; x += 520) {
        ctx.beginPath();
        ctx.moveTo(x + 40, 0);
        ctx.lineTo(x + 210, viewportH * 0.62);
        ctx.moveTo(x + 440, 0);
        ctx.lineTo(x + 280, viewportH * 0.56);
        ctx.stroke();

        // Faint glowing wizard containment circle etched into deep bedrock
        const sealPulse = 0.14 + Math.sin(time * 2.1 + x * 0.01) * 0.06;
        ctx.strokeStyle = `rgba(217, 70, 239, ${sealPulse})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x + 250, viewportH * 0.48, 76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(148, 120, 96, 0.25)';
        ctx.lineWidth = 5;
      }
    }

    // ── Far Cavern Ceiling Stalactites & Growing Amethyst Geode Spires ──
    ctx.fillStyle = stalactiteColors[dIdx];
    for (let x = farShift - 440; x < viewportW + 440; x += 440) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 90, viewportH * (0.2 + depth * 0.015));
      ctx.lineTo(x + 170, viewportH * 0.1);
      ctx.lineTo(x + 280, viewportH * (0.24 + depth * 0.016));
      ctx.lineTo(x + 370, viewportH * 0.13);
      ctx.lineTo(x + 440, 0);
      ctx.closePath();
      ctx.fill();

      // Background geode spires scale from tiny distant crystal tips (Depth 1) to towering glowing cathedrals (Depth 4-5)
      if (depth >= 2) {
        const pulse = (0.12 + depth * 0.055) + Math.sin(time * 2.2 + x * 0.01) * 0.06;
        const spireTop1 = viewportH * (0.76 - depth * 0.09);
        const spireTop2 = viewportH * (0.82 - depth * 0.075);
        ctx.fillStyle = depth >= 4
          ? `rgba(217, 70, 239, ${pulse})`
          : `rgba(168, 85, 247, ${pulse})`;
        ctx.beginPath();
        ctx.moveTo(x + 115, viewportH);
        ctx.lineTo(x + 150, spireTop1);
        ctx.lineTo(x + 190, viewportH);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(x + 292, viewportH);
        ctx.lineTo(x + 322, spireTop2);
        ctx.lineTo(x + 356, viewportH);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = stalactiteColors[dIdx];
      }
    }

    // ── Mid-ground Subterranean Mine Arches, Timber Hoisting Derricks & Shifting Lanterns ──
    const midShift = -(camX * 0.16) % 360;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = midShift - 360; x < viewportW + 360; x += 360) {
      ctx.fillRect(x + 40, viewportH * 0.3, 28, viewportH * 0.7);
      ctx.fillRect(x + 220, viewportH * 0.25, 34, viewportH * 0.75);
      // Horizontal mine hoist timber beams in upper working levels (Depths 1-2)
      if (depth <= 2) {
        ctx.fillRect(x + 40, viewportH * 0.38, 214, 10);
        ctx.fillRect(x + 40, viewportH * 0.62, 214, 8);
      }
      // Lantern glow shifts from warm working dwarven amber (Depth 1) -> eerie violet blight (Depth 3-5)
      const lampColor =
        depth === 1 ? 'rgba(245, 158, 11, 0.30)'
        : depth === 2 ? 'rgba(217, 138, 92, 0.20)'
        : depth === 3 ? 'rgba(168, 85, 247, 0.22)'
        : 'rgba(232, 121, 249, 0.26)';
      ctx.fillStyle = lampColor;
      ctx.beginPath();
      ctx.arc(x + 237, viewportH * 0.46, depth === 1 ? 32 : 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = theme.parallaxColor;
    }

    // ── Humid Subterranean Drifting Mist Layer (Depths 2-4) ──
    if (depth >= 2 && depth <= 4) {
      const mistShift = -(camX * 0.22 + time * (10 + depth * 4)) % 520;
      const mistA = depth === 2 ? 0.08 : depth === 3 ? 0.14 : 0.12;
      ctx.fillStyle = depth === 2 ? `rgba(148, 184, 218, ${mistA})` : `rgba(168, 120, 232, ${mistA})`;
      for (let x = mistShift - 520; x < viewportW + 520; x += 520) {
        ctx.beginPath();
        ctx.ellipse(x + 260, viewportH * 0.84, 290, 56 + depth * 10, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // ── Falling Condensation / Cavern Moisture Rain Streaks (Depths 2-4) ──
    if (depth >= 2 && depth <= 4) {
      const dropCount = depth === 2 ? 14 : depth === 3 ? 28 : 22;
      ctx.fillStyle = depth === 2 ? 'rgba(186, 230, 253, 0.26)' : 'rgba(196, 181, 253, 0.28)';
      for (let d = 0; d < dropCount; d++) {
        const dx = ((d * 173 - camX * 0.2) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
        const speed = 150 + (d % 5) * 35;
        const dy = ((d * 97 + time * speed) % (viewportH + 30)) - 15;
        ctx.fillRect(dx, dy, 1.5, 9 + (d % 3) * 4);
      }
    }

    // ── Floating Dust / Blight Motes (Warm golden ore dust in Depth 1 -> Violet crystal embers in Depths 3-5) ──
    const moteCount = 12 + depth * 5;
    ctx.fillStyle = depth === 1 ? 'rgba(251, 191, 36, 0.36)' : depth === 2 ? 'rgba(196, 181, 253, 0.38)' : 'rgba(232, 121, 249, 0.52)';
    for (let m = 0; m < moteCount; m++) {
      const mx = ((m * 137 - camX * 0.14 + time * (10 + depth * 3)) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
      const rise = depth >= 4 ? -time * 22 : 0;
      const my = ((m * 89 + rise + Math.sin(time * 1.4 + m) * 28) % viewportH + viewportH) % viewportH;
      ctx.fillRect(mx, my, depth >= 4 ? 3 : 2.2, depth >= 4 ? 3 : 2.2);
    }
    ctx.restore();
    return;
  }

  if (env === 'cyberpunk') {
    // NEO-TOKYO 2099 PARALLAX: Stages 1-3 Megatower Skyline & Spinner Traffic -> Stage 4 Robotics Foundry -> Stage 5 Sky-Penthouse Climax!
    const cybStage = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));

    if (cybStage === 4) {
      // STAGE 4: KURO-CORP ROBOTICS FOUNDRY & SERVER VAULT
      // Deep cyber-reactor horizon glow
      const rGlow = ctx.createRadialGradient(viewportW * 0.5, viewportH * 0.42, 20, viewportW * 0.5, viewportH * 0.42, viewportH * 0.72);
      rGlow.addColorStop(0, 'rgba(34, 211, 238, 0.22)');
      rGlow.addColorStop(0.5, 'rgba(236, 72, 153, 0.12)');
      rGlow.addColorStop(1, 'rgba(2, 6, 23, 0)');
      ctx.fillStyle = rGlow;
      ctx.fillRect(0, 0, viewportW, viewportH);

      // Towering mainframe server racks with blinking telemetry LEDs
      const rackShift = -(camX * 0.08) % 320;
      for (let x = rackShift - 320; x < viewportW + 320; x += 320) {
        ctx.fillStyle = '#090e1c';
        ctx.fillRect(x + 24, 0, 88, viewportH);
        ctx.fillRect(x + 156, 0, 108, viewportH);
        // Server blade dividers & blinking status LEDs
        for (let sy = 36; sy < viewportH - 30; sy += 22) {
          ctx.fillStyle = '#141d34';
          ctx.fillRect(x + 32, sy, 72, 10);
          ctx.fillRect(x + 166, sy, 88, 10);
          const blink = Math.sin(time * 5 + x * 0.03 + sy * 0.17) > 0.15;
          ctx.fillStyle = blink ? 'rgba(34, 211, 238, 0.72)' : 'rgba(236, 72, 153, 0.52)';
          ctx.fillRect(x + 38, sy + 3, 6, 4);
          ctx.fillRect(x + 50, sy + 3, 14, 4);
          ctx.fillStyle = (sy % 44 === 0) ? 'rgba(250, 204, 21, 0.65)' : 'rgba(56, 189, 248, 0.55)';
          ctx.fillRect(x + 174, sy + 3, 8, 4);
          ctx.fillRect(x + 234, sy + 3, 12, 4);
        }
      }

      // Sweeping crimson foundry laser security curtains
      const scanShift = -(camX * 0.14) % 420;
      for (let x = scanShift - 420; x < viewportW + 420; x += 420) {
        const sweep = Math.sin(time * 1.4 + x * 0.01) * 55;
        ctx.strokeStyle = 'rgba(244, 63, 94, 0.24)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 210, 0);
        ctx.lineTo(x + 210 + sweep, viewportH);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // Horizon neon smog gradient (deeper electric storm in Stage 5)
    const smogGrad = ctx.createLinearGradient(0, viewportH * 0.45, 0, viewportH);
    if (cybStage === 5) {
      smogGrad.addColorStop(0, 'rgba(34, 211, 238, 0)');
      smogGrad.addColorStop(0.55, 'rgba(190, 24, 93, 0.18)');
      smogGrad.addColorStop(1, 'rgba(34, 211, 238, 0.28)');
    } else {
      smogGrad.addColorStop(0, 'rgba(236, 72, 153, 0)');
      smogGrad.addColorStop(0.6, 'rgba(236, 72, 153, 0.14)');
      smogGrad.addColorStop(1, 'rgba(34, 211, 238, 0.24)');
    }
    ctx.fillStyle = smogGrad;
    ctx.fillRect(0, viewportH * 0.45, viewportW, viewportH * 0.55);

    // Stage 5: Giant Holographic Kuro-Corp Synth-Shogun Crest + Storm Lightning above Neo-Tokyo!
    if (cybStage === 5) {
      const flash = Math.pow(Math.max(0, Math.sin(time * 1.7) * Math.sin(time * 4.3)), 10);
      if (flash > 0.18) {
        ctx.fillStyle = `rgba(186, 230, 253, ${flash * 0.22})`;
        ctx.fillRect(0, 0, viewportW, viewportH);
      }
      const cx = viewportW * 0.5;
      const cy = viewportH * 0.34;
      const pulse = 0.8 + Math.sin(time * 3.1) * 0.2;
      const cGlow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 195);
      cGlow.addColorStop(0, `rgba(244, 63, 94, ${0.32 * pulse})`);
      cGlow.addColorStop(0.5, `rgba(34, 211, 238, ${0.16 * pulse})`);
      cGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = cGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 195, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.22);
      ctx.strokeStyle = `rgba(34, 211, 238, ${0.35 * pulse})`;
      ctx.lineWidth = 2;
      ctx.setLineDash([18, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, 128, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.rotate(-time * 0.4);
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.42 * pulse})`;
      ctx.beginPath();
      ctx.arc(0, 0, 92, 0, Math.PI * 2);
      ctx.stroke();
      // Stylized Synth-Shogun crescent emblem
      ctx.strokeStyle = `rgba(250, 204, 21, ${0.45 * pulse})`;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, -10, 44, 0.22 * Math.PI, 0.78 * Math.PI, true);
      ctx.stroke();
      ctx.restore();
    }

    // Sweeping CorpSec Police / Helicopter Searchlights across the Neo-Tokyo sky
    for (let s = 0; s < 3; s++) {
      const originX = viewportW * (0.18 + s * 0.32);
      const originY = cybStage === 5 ? viewportH * 0.92 : viewportH * 0.98;
      const sway = Math.sin(time * (0.65 + s * 0.22) + s * 2.1) * 0.42;
      const beamLen = viewportH * 1.1;
      const bx = originX + Math.sin(sway) * beamLen;
      const by = originY - Math.cos(sway) * beamLen;
      ctx.fillStyle = s === 1 ? 'rgba(236, 72, 153, 0.08)' : 'rgba(34, 211, 238, 0.09)';
      ctx.beginPath();
      ctx.moveTo(originX - 8, originY);
      ctx.lineTo(bx - 54, by);
      ctx.lineTo(bx + 54, by);
      ctx.lineTo(originX + 8, originY);
      ctx.closePath();
      ctx.fill();
    }

    // Layer 1: Ultra-distant towering Neo-Tokyo Megatowers with red aviation beacons
    const megaShift = -(camX * 0.05) % 640;
    const altOffset = cybStage >= 3 ? viewportH * 0.14 : cybStage === 2 ? viewportH * 0.06 : 0;
    for (let x = megaShift - 640; x < viewportW + 640; x += 640) {
      ctx.fillStyle = '#070b1a';
      ctx.fillRect(x + 30, viewportH * 0.12 + altOffset, 108, viewportH);
      ctx.fillRect(x + 178, viewportH * 0.04 + altOffset, 146, viewportH);
      ctx.fillRect(x + 368, viewportH * 0.16 + altOffset, 118, viewportH);
      ctx.fillRect(x + 516, viewportH * 0.08 + altOffset, 98, viewportH);
      // Stepped skyscraper crowns & spires
      ctx.fillRect(x + 216, viewportH * 0.0 + altOffset, 70, viewportH * 0.05);
      ctx.fillRect(x + 249, Math.max(4, viewportH * 0.0 + altOffset - 42), 4, 48);
      ctx.fillRect(x + 563, Math.max(8, viewportH * 0.08 + altOffset - 38), 3, 42);
      // Blinking crimson aviation warning beacons
      const beacon = Math.sin(time * 3.8 + x * 0.01) > 0;
      ctx.fillStyle = beacon ? 'rgba(244, 63, 94, 0.92)' : 'rgba(244, 63, 94, 0.25)';
      ctx.beginPath();
      ctx.arc(x + 251, Math.max(6, viewportH * 0.0 + altOffset - 42), 3.2, 0, Math.PI * 2);
      ctx.arc(x + 564, Math.max(10, viewportH * 0.08 + altOffset - 38), 2.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // Layer 2: Closer illuminated Neo-Tokyo Skyscrapers with neon billboards & window grids
    const farShift = -(camX * 0.11) % 520;
    for (let x = farShift - 520; x < viewportW + 520; x += 520) {
      ctx.fillStyle = '#0c1228';
      ctx.fillRect(x + 18, viewportH * 0.22 + altOffset * 0.65, 96, viewportH);
      ctx.fillRect(x + 138, viewportH * 0.14 + altOffset * 0.65, 134, viewportH);
      ctx.fillRect(x + 296, viewportH * 0.28 + altOffset * 0.65, 88, viewportH);
      ctx.fillRect(x + 404, viewportH * 0.18 + altOffset * 0.65, 102, viewportH);

      // Vertical neon architectural edge-strips
      ctx.fillStyle = 'rgba(34, 211, 238, 0.42)';
      ctx.fillRect(x + 138, viewportH * 0.14 + altOffset * 0.65, 3, viewportH * 0.72);
      ctx.fillStyle = 'rgba(236, 72, 153, 0.44)';
      ctx.fillRect(x + 503, viewportH * 0.18 + altOffset * 0.65, 3, viewportH * 0.66);

      // Glowing magenta, cyan & amber holographic billboard blocks
      const holoPulse = 0.28 + Math.sin(time * 2.8 + x * 0.015) * 0.1;
      ctx.fillStyle = `rgba(236, 72, 153, ${holoPulse + 0.14})`;
      ctx.fillRect(x + 158, viewportH * 0.24 + altOffset * 0.65, 94, 22);
      ctx.fillStyle = `rgba(34, 211, 238, ${holoPulse + 0.16})`;
      ctx.fillRect(x + 34, viewportH * 0.34 + altOffset * 0.65, 62, 16);
      ctx.fillStyle = `rgba(250, 204, 21, ${holoPulse + 0.08})`;
      ctx.fillRect(x + 420, viewportH * 0.28 + altOffset * 0.65, 70, 18);

      // Lit office window rows
      ctx.fillStyle = 'rgba(125, 211, 252, 0.24)';
      for (let wy = viewportH * 0.36 + altOffset * 0.65; wy < viewportH * 0.88; wy += 20) {
        ctx.fillRect(x + 154, wy, 20, 5);
        ctx.fillRect(x + 188, wy, 20, 5);
        ctx.fillRect(x + 222, wy, 20, 5);
        if ((Math.floor(wy) % 40) === 0) {
          ctx.fillStyle = 'rgba(244, 114, 182, 0.24)';
          ctx.fillRect(x + 418, wy + 6, 26, 5);
          ctx.fillRect(x + 458, wy + 6, 26, 5);
          ctx.fillStyle = 'rgba(125, 211, 252, 0.24)';
        }
      }
    }

    // Flying Spinner Hover-Traffic light streaks zooming between Neo-Tokyo towers!
    for (let t = 0; t < 12; t++) {
      const dir = t % 2 === 0 ? 1 : -1;
      const laneY = viewportH * (0.28 + (t % 5) * 0.11);
      const speed = 135 + (t % 4) * 58;
      const tx = ((t * 197 + time * speed * dir - camX * 0.14) % (viewportW + 180) + viewportW + 180) % (viewportW + 180) - 90;
      ctx.fillStyle = dir > 0 ? 'rgba(34, 211, 238, 0.72)' : 'rgba(244, 63, 94, 0.72)';
      ctx.fillRect(tx, laneY, 18, 2.5);
      ctx.fillStyle = dir > 0 ? 'rgba(34, 211, 238, 0.22)' : 'rgba(244, 63, 94, 0.22)';
      ctx.fillRect(dir > 0 ? tx - 28 : tx + 18, laneY + 0.5, 28, 1.5);
    }

    // Stage 5: Low storm clouds drifting beneath the Executive Sky-Penthouse
    if (cybStage === 5) {
      const cShift = -(camX * 0.14 + time * 16) % 340;
      ctx.fillStyle = 'rgba(30, 41, 59, 0.42)';
      for (let x = cShift - 340; x < viewportW + 340; x += 340) {
        ctx.beginPath();
        ctx.ellipse(x + 110, viewportH * 0.88, 160, 38, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 260, viewportH * 0.92, 140, 32, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Slanted glowing neon rain streaks
    ctx.strokeStyle = cybStage === 5 ? 'rgba(165, 243, 252, 0.34)' : 'rgba(103, 232, 249, 0.28)';
    ctx.lineWidth = 1.25;
    const rainCount = cybStage === 5 ? 58 : 44;
    for (let r = 0; r < rainCount; r++) {
      const rx = ((r * 83 - camX * 0.22 - time * 135) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
      const ry = ((r * 67 + time * 470) % (viewportH + 40)) - 20;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 7, ry + 24);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'pirate') {
    // SKULLTIDE COVE & ARMADA PARALLAX: Tropical Sunset Sea, Distant Galleon Sails & Palm Silhouettes!
    const farShift = -(camX * 0.06) % 560;
    // Ocean horizon sheen
    ctx.fillStyle = 'rgba(14, 116, 144, 0.24)';
    ctx.fillRect(0, viewportH * 0.68, viewportW, viewportH * 0.32);
    for (let x = farShift - 560; x < viewportW + 560; x += 560) {
      // Distant pirate galleon silhouette on horizon
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(x + 70, viewportH * 0.72);
      ctx.lineTo(x + 190, viewportH * 0.72);
      ctx.lineTo(x + 172, viewportH * 0.78);
      ctx.lineTo(x + 88, viewportH * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(x + 126, viewportH * 0.44, 5, viewportH * 0.28);
      // Billowing mainsail
      ctx.fillStyle = 'rgba(254, 243, 199, 0.22)';
      ctx.beginPath();
      ctx.moveTo(x + 131, viewportH * 0.47);
      ctx.quadraticCurveTo(x + 176, viewportH * 0.56, x + 131, viewportH * 0.68);
      ctx.closePath();
      ctx.fill();
      // Tropical island volcanic crag & palm silhouettes
      ctx.fillStyle = '#132036';
      ctx.beginPath();
      ctx.moveTo(x + 310, viewportH * 0.75);
      ctx.lineTo(x + 410, viewportH * 0.48);
      ctx.lineTo(x + 510, viewportH * 0.75);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'paradox') {
    // THE GHOST PARADOX PARALLAX: Floating Shattered Doors, Swirling Spectral Rift & Inverted Clocks!
    const farShift = -(camX * 0.08) % 460;
    for (let x = farShift - 460; x < viewportW + 460; x += 460) {
      const bob = Math.sin(time * 1.4 + x * 0.01) * 14;
      // Floating glowing dimensional doorway
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(x + 90, viewportH * 0.22 + bob, 56, 108);
      ctx.fillStyle = 'rgba(45, 212, 191, 0.16)';
      ctx.fillRect(x + 94, viewportH * 0.22 + bob + 4, 48, 100);
      // Floating fractured clock dial
      ctx.strokeStyle = 'rgba(196, 181, 253, 0.34)';
      ctx.beginPath();
      ctx.arc(x + 320, viewportH * 0.32 - bob, 44, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 320, viewportH * 0.32 - bob);
      ctx.lineTo(x + 320 + Math.cos(time * 0.8) * 30, viewportH * 0.32 - bob + Math.sin(time * 0.8) * 30);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'mirror_cathedral') {
    // SHATTERED MIRROR CATHEDRAL PARALLAX: Gothic Stained-Glass Rose Windows, Prism Light Beams & Drifting Mirror Shards!
    const farShift = -(camX * 0.08) % 440;
    for (let x = farShift - 440; x < viewportW + 440; x += 440) {
      // Diagonal cyan-magenta cathedral prism shafts
      ctx.fillStyle = 'rgba(103, 232, 249, 0.07)';
      ctx.beginPath();
      ctx.moveTo(x + 40, 0);
      ctx.lineTo(x + 125, 0);
      ctx.lineTo(x + 255, viewportH);
      ctx.lineTo(x + 145, viewportH);
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = 'rgba(244, 114, 182, 0.055)';
      ctx.beginPath();
      ctx.moveTo(x + 210, 0);
      ctx.lineTo(x + 275, 0);
      ctx.lineTo(x + 390, viewportH);
      ctx.lineTo(x + 300, viewportH);
      ctx.closePath();
      ctx.fill();

      // Shattered Gothic Rose Window Silhouette
      const rx = x + 220;
      const ry = viewportH * 0.32;
      ctx.strokeStyle = 'rgba(165, 180, 252, 0.34)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(rx, ry, 58, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.24)';
      ctx.lineWidth = 1.4;
      for (let spoke = 0; spoke < 8; spoke++) {
        const a = (spoke * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(a) * 58, ry + Math.sin(a) * 58);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(244, 114, 182, 0.14)';
      ctx.beginPath();
      ctx.arc(rx, ry, 18, 0, Math.PI * 2);
      ctx.fill();

      // Slowly tumbling floating mirror glass shards
      const bob = Math.sin(time * 1.5 + x * 0.015) * 16;
      ctx.save();
      ctx.translate(x + 95, viewportH * 0.44 + bob);
      ctx.rotate(Math.sin(time * 0.7 + x) * 0.4);
      ctx.fillStyle = 'rgba(224, 242, 254, 0.2)';
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(14, -4);
      ctx.lineTo(4, 22);
      ctx.lineTo(-12, 6);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (env === 'mansion') {
    // VELVET BLOOD CHATEAU PARALLAX: Tall Baroque Arched Windows, Draped Velvet Curtains & Chandelier Glow!
    const farShift = -(camX * 0.1) % 380;
    for (let x = farShift - 380; x < viewportW + 380; x += 380) {
      ctx.fillStyle = 'rgba(251, 191, 36, 0.16)';
      ctx.beginPath();
      ctx.arc(x + 190, viewportH * 0.34, 48, Math.PI, 0);
      ctx.lineTo(x + 238, viewportH * 0.72);
      ctx.lineTo(x + 142, viewportH * 0.72);
      ctx.closePath();
      ctx.fill();
      // Crimson drapery panels flanking window
      ctx.fillStyle = 'rgba(136, 19, 55, 0.42)';
      ctx.fillRect(x + 124, viewportH * 0.2, 26, viewportH * 0.56);
      ctx.fillRect(x + 230, viewportH * 0.2, 26, viewportH * 0.56);
    }
    ctx.restore();
    return;
  }

  if (env === 'underwater') {
    // SUNKEN PELAGIA PARALLAX: Shimmering Surface Caustic Light Shafts, Sunken Domes & Rising Bubbles!
    const farShift = -(camX * 0.07) % 480;
    for (let x = farShift - 480; x < viewportW + 480; x += 480) {
      // Diagonal sunlit ocean caustic shafts
      ctx.fillStyle = 'rgba(125, 211, 252, 0.08)';
      ctx.beginPath();
      ctx.moveTo(x + 60, 0);
      ctx.lineTo(x + 150, 0);
      ctx.lineTo(x + 260, viewportH);
      ctx.lineTo(x + 140, viewportH);
      ctx.closePath();
      ctx.fill();
      // Distant sunken glass dome silhouette
      ctx.fillStyle = '#072a42';
      ctx.beginPath();
      ctx.arc(x + 340, viewportH * 0.72, 92, Math.PI, 0);
      ctx.lineTo(x + 432, viewportH);
      ctx.lineTo(x + 248, viewportH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.3)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    // Rising underwater bubbles
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.42)';
    ctx.lineWidth = 1.2;
    for (let b = 0; b < 24; b++) {
      const bx = ((b * 97 - camX * 0.14 + Math.sin(time * 2 + b) * 14) % (viewportW + 30) + viewportW + 30) % (viewportW + 30) - 15;
      const by = ((viewportH - ((b * 71 + time * 42) % (viewportH + 30))) + viewportH) % viewportH;
      ctx.beginPath();
      ctx.arc(bx, by, 2.5 + (b % 3), 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'frost') {
    // FROSTWARDEN CITADEL — 3 SWITCHABLE SYMPHONY OF THE NIGHT CINEMATIC 6-LAYER MOVING PARALLAX DESIGNS!
    const rn = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
    const isSummit = rn === 5;

    // ═══════════════════════════════════════════════════════════════════════════
    // DESIGN II: CRIMSON ECLIPSE CLOCKTOWER (Blood-Moon, Giant Turning Gears & Obsidian Ice Ruins)
    // ═══════════════════════════════════════════════════════════════════════════
    if (frostStyle === 'crimson_eclipse') {
      // Layer 1A: Occult Blood-Sky Starfield
      for (let st = 0; st < 42; st++) {
        const sx = ((st * 139 + 29 - camX * 0.014) % viewportW + viewportW) % viewportW;
        const sy = (st * 71 + 13) % Math.floor(viewportH * 0.46);
        const tw = 0.24 + Math.sin(time * (2.1 + (st % 3) * 0.7) + st) * 0.3;
        ctx.fillStyle = st % 4 === 0 ? `rgba(253, 164, 175, ${tw})` : `rgba(254, 240, 138, ${tw * 0.75})`;
        ctx.fillRect(sx, sy, st % 6 === 0 ? 2.2 : 1.3, st % 6 === 0 ? 2.2 : 1.3);
      }

      // Layer 1B: Colossal Crimson Blood-Moon Eclipse with Blazing Scarlet-Gold Corona!
      const ex = isSummit ? viewportW * 0.5 : viewportW * 0.68 - ((camX * 0.016) % (viewportW * 0.22));
      const ey = isSummit ? viewportH * 0.23 : viewportH * 0.21;
      const er = isSummit ? 92 : 68;
      const corona = ctx.createRadialGradient(ex, ey, er * 0.82, ex, ey, er * 4.2);
      corona.addColorStop(0, 'rgba(254, 202, 202, 0.78)');
      corona.addColorStop(0.18, 'rgba(244, 63, 94, 0.52)');
      corona.addColorStop(0.46, 'rgba(159, 18, 57, 0.24)');
      corona.addColorStop(0.75, 'rgba(88, 28, 135, 0.1)');
      corona.addColorStop(1, 'rgba(13, 3, 10, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(ex, ey, er * 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Slowly rotating occult eclipse flare spokes
      ctx.save();
      ctx.translate(ex, ey);
      for (let r = 0; r < 12; r++) {
        const ang = (r / 12) * Math.PI * 2 + time * 0.04;
        ctx.fillStyle = r % 2 === 0 ? 'rgba(251, 113, 133, 0.14)' : 'rgba(251, 191, 36, 0.09)';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(ang - 0.06) * er * 3.1, Math.sin(ang - 0.06) * er * 3.1);
        ctx.lineTo(Math.cos(ang + 0.06) * er * 3.1, Math.sin(ang + 0.06) * er * 3.1);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Blazing crimson-gold ring & pitch-black eclipsed lunar core
      ctx.strokeStyle = '#fda4af';
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(ex, ey, er + 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#0c0309';
      ctx.beginPath();
      ctx.arc(ex, ey, er * 0.96, 0, Math.PI * 2);
      ctx.fill();
      // Subtle crimson rim crescent bleed
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(ex, ey, er * 1.05, -0.8, 1.3);
      ctx.stroke();

      // Layer 2: Drifting Ember-Lit Crimson & Plum Storm Clouds
      const cSpan = 560;
      const cDrift = -((camX * 0.036 + time * 18) % cSpan);
      for (let x = cDrift - cSpan; x < viewportW + cSpan; x += cSpan) {
        const cy = viewportH * 0.3 + Math.sin(x * 0.011) * 14;
        ctx.fillStyle = 'rgba(251, 113, 133, 0.16)';
        ctx.beginPath();
        ctx.ellipse(x + 150, cy - 6, 135, 26, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 295, cy - 16, 165, 34, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 425, cy - 4, 130, 24, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(26, 6, 18, 0.56)';
        ctx.beginPath();
        ctx.ellipse(x + 155, cy + 5, 140, 24, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 300, cy - 3, 170, 32, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 430, cy + 6, 132, 22, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 3: Colossal Slowly Turning Gothic Clocktower Gears & Jagged Obsidian Spires (camX * 0.08)
      const drawParallaxGear = (gx: number, gy: number, gr: number, teeth: number, rot: number, stroke: string) => {
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(rot);
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 7;
        ctx.beginPath();
        ctx.arc(0, 0, gr, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(0, 0, gr * 0.56, 0, Math.PI * 2);
        ctx.stroke();
        for (let t = 0; t < teeth; t++) {
          const a = (t / teeth) * Math.PI * 2;
          ctx.fillStyle = stroke;
          ctx.save();
          ctx.rotate(a);
          ctx.fillRect(gr - 2, -5, 14, 10);
          ctx.restore();
        }
        for (let sp = 0; sp < 6; sp++) {
          const a = (sp / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * gr, Math.sin(a) * gr);
          ctx.stroke();
        }
        ctx.restore();
      };

      const farSpan = 560;
      const farShift = -(((camX * 0.08) % farSpan) + farSpan) % farSpan;
      for (let x = farShift - farSpan; x < viewportW + farSpan; x += farSpan) {
        // Giant background clockwork gears looming behind the castle peaks!
        drawParallaxGear(x + 210, viewportH * 0.44, 110, 14, time * 0.14, 'rgba(136, 19, 55, 0.34)');
        drawParallaxGear(x + 370, viewportH * 0.36, 76, 10, -time * 0.21, 'rgba(180, 83, 9, 0.26)');

        // Jagged obsidian-ice mountain silhouette
        const mGrad = ctx.createLinearGradient(0, viewportH * 0.24, 0, viewportH);
        mGrad.addColorStop(0, '#2c0b1d');
        mGrad.addColorStop(0.55, '#190612');
        mGrad.addColorStop(1, '#0b0209');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 90, viewportH * 0.42);
        ctx.lineTo(x + 170, viewportH * 0.28);
        ctx.lineTo(x + 255, viewportH * 0.5);
        ctx.lineTo(x + 350, viewportH * 0.34);
        ctx.lineTo(x + 425, viewportH * 0.22);
        ctx.lineTo(x + 510, viewportH * 0.46);
        ctx.lineTo(x + farSpan, viewportH);
        ctx.closePath();
        ctx.fill();

        // Distant Gothic Bell-Spire Cathedral on the peak with glowing blood-ruby lancets
        const kx = x + 402;
        const ky = viewportH * 0.23;
        ctx.fillStyle = '#14040e';
        ctx.fillRect(kx, ky, 46, 128);
        ctx.beginPath();
        ctx.moveTo(kx - 4, ky);
        ctx.lineTo(kx + 23, ky - 64);
        ctx.lineTo(kx + 50, ky);
        ctx.fill();
        ctx.fillStyle = 'rgba(244, 63, 94, 0.65)';
        ctx.fillRect(kx + 11, ky + 20, 5, 16);
        ctx.fillRect(kx + 28, ky + 20, 5, 16);
        ctx.fillStyle = 'rgba(251, 191, 36, 0.55)';
        ctx.fillRect(kx + 20, ky + 48, 6, 14);
      }

      // Layer 4: Mid-Distance Ruined Clocktower Viaducts, Hanging Frozen Chains & Blood-Rose Windows (camX * 0.16)
      const midSpan = 480;
      const midShift = -(((camX * 0.16) % midSpan) + midSpan) % midSpan;
      for (let x = midShift - midSpan; x < viewportW + midSpan; x += midSpan) {
        const baseTop = viewportH * 0.51;
        drawParallaxGear(x + 310, baseTop + 20, 62, 10, time * 0.25, 'rgba(244, 63, 94, 0.2)');
        ctx.fillStyle = '#160612';
        ctx.fillRect(x, baseTop + 34, midSpan, viewportH - baseTop);
        // Jagged gothic cathedral parapet silhouette
        ctx.beginPath();
        ctx.moveTo(x, baseTop + 36);
        ctx.lineTo(x + 42, baseTop + 4);
        ctx.lineTo(x + 74, baseTop + 34);
        ctx.lineTo(x + 150, baseTop + 34);
        ctx.lineTo(x + 178, baseTop - 48);
        ctx.lineTo(x + 210, baseTop - 22);
        ctx.lineTo(x + 236, baseTop + 34);
        ctx.lineTo(x + 356, baseTop + 34);
        ctx.lineTo(x + 382, baseTop - 18);
        ctx.lineTo(x + 422, baseTop + 34);
        ctx.lineTo(x + midSpan, baseTop + 34);
        ctx.lineTo(x + midSpan, viewportH);
        ctx.lineTo(x, viewportH);
        ctx.closePath();
        ctx.fill();

        // Crimson-lit gothic arches with suspended ice-crusted chains!
        for (let a = 0; a < 3; a++) {
          const ax = x + 42 + a * 152;
          const ay = baseTop + 68;
          const aGlow = ctx.createLinearGradient(ax, ay, ax, viewportH * 0.92);
          aGlow.addColorStop(0, 'rgba(244, 63, 94, 0.22)');
          aGlow.addColorStop(0.55, 'rgba(76, 13, 31, 0.34)');
          aGlow.addColorStop(1, 'rgba(13, 3, 10, 0.78)');
          ctx.fillStyle = aGlow;
          ctx.beginPath();
          ctx.moveTo(ax, viewportH);
          ctx.lineTo(ax, ay + 48);
          ctx.quadraticCurveTo(ax, ay, ax + 42, ay - 22);
          ctx.quadraticCurveTo(ax + 84, ay, ax + 84, ay + 48);
          ctx.lineTo(ax + 84, viewportH);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(253, 164, 175, 0.24)';
          ctx.lineWidth = 2;
          ctx.stroke();
          // Hanging iron chain inside each gothic arch
          ctx.strokeStyle = 'rgba(203, 213, 225, 0.24)';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([5, 4]);
          ctx.beginPath();
          ctx.moveTo(ax + 42, ay - 16);
          ctx.lineTo(ax + 42 + Math.sin(time * 1.6 + a) * 5, ay + 95);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      }

      // Layer 5: Near Parallax Winged Gargoyle Statues, Iron Spear Fences & Scarlet-Indigo Mist (camX * 0.29)
      const nearSpan = 420;
      const nearShift = -(((camX * 0.29) % nearSpan) + nearSpan) % nearSpan;
      for (let x = nearShift - nearSpan; x < viewportW + nearSpan; x += nearSpan) {
        const gb = viewportH * 0.92;
        // Wrought-iron gothic spear fence railing
        ctx.fillStyle = '#0e030b';
        ctx.fillRect(x, gb - 44, nearSpan, 5);
        for (let fx = x + 14; fx < x + nearSpan; fx += 24) {
          ctx.fillRect(fx, gb - 62, 3, 62);
          ctx.beginPath();
          ctx.moveTo(fx - 2, gb - 62);
          ctx.lineTo(fx + 1.5, gb - 72);
          ctx.lineTo(fx + 5, gb - 62);
          ctx.fill();
        }
        // Perched Horned Winged Gargoyle Statue on Stone Plinth
        const gx = x + 155;
        ctx.fillRect(gx - 26, gb - 64, 52, 64);
        ctx.beginPath();
        ctx.moveTo(gx - 18, gb - 64);
        ctx.lineTo(gx - 56, gb - 134);
        ctx.lineTo(gx - 12, gb - 108);
        ctx.lineTo(gx, gb - 132);
        ctx.lineTo(gx + 12, gb - 108);
        ctx.lineTo(gx + 56, gb - 134);
        ctx.lineTo(gx + 18, gb - 64);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 113, 133, 0.34)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Rolling Scarlet-Violet Mist
      const mistGrad = ctx.createLinearGradient(0, viewportH * 0.68, 0, viewportH);
      mistGrad.addColorStop(0, 'rgba(244, 63, 94, 0)');
      mistGrad.addColorStop(0.55, 'rgba(159, 18, 57, 0.16)');
      mistGrad.addColorStop(1, 'rgba(251, 113, 133, 0.24)');
      ctx.fillStyle = mistGrad;
      ctx.beginPath();
      ctx.moveTo(0, viewportH);
      for (let mx = 0; mx <= viewportW + 40; mx += 40) {
        const mh = Math.sin((mx + camX * 0.25 + time * 30) * 0.011) * 18;
        ctx.lineTo(mx, viewportH * 0.78 + mh);
      }
      ctx.lineTo(viewportW, viewportH);
      ctx.closePath();
      ctx.fill();

      // Layer 6: Crimson Ash Embers + Driven Silver Frost Sleet
      for (let s = 0; s < 54; s++) {
        const isEmber = s % 3 === 0;
        const speedX = isEmber ? 64 : 105;
        const speedY = isEmber ? -42 : 122;
        const sx =
          (((s * 97 - camX * (isEmber ? 0.24 : 0.36) - time * speedX) % (viewportW + 40)) + viewportW + 40) %
            (viewportW + 40) -
          20;
        const sy =
          (((s * 67 + time * speedY) % (viewportH + 30)) + viewportH + 30) % (viewportH + 30) - 15;
        if (isEmber) {
          ctx.fillStyle = 'rgba(251, 113, 133, 0.72)';
          ctx.beginPath();
          ctx.arc(sx, sy, 2.0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = 'rgba(241, 245, 249, 0.58)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 6, sy - 7);
          ctx.stroke();
        }
      }
      ctx.restore();
      return;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // DESIGN III: GOLDEN ASTRAL MARBLE SPIRE (Twin Moons, Armillary Rings & Alabaster Sky-Cathedrals)
    // ═══════════════════════════════════════════════════════════════════════════
    if (frostStyle === 'astral_cathedral') {
      // Layer 1A: Faint Twilight Diamond Starfield
      for (let st = 0; st < 38; st++) {
        const sx = ((st * 149 + 33 - camX * 0.012) % viewportW + viewportW) % viewportW;
        const sy = (st * 59 + 15) % Math.floor(viewportH * 0.42);
        const tw = 0.28 + Math.sin(time * (1.7 + (st % 4) * 0.5) + st) * 0.34;
        ctx.fillStyle = st % 3 === 0 ? `rgba(254, 243, 199, ${tw})` : `rgba(224, 242, 254, ${tw * 0.85})`;
        ctx.fillRect(sx, sy, 1.8, 1.8);
      }

      // Layer 1B: Twin Celestial Moons + Slowly Revolving Golden Astrolabe Armillary Rings + Sunbeams!
      const ax = isSummit ? viewportW * 0.5 : viewportW * 0.66 - ((camX * 0.015) % (viewportW * 0.2));
      const ay = isSummit ? viewportH * 0.24 : viewportH * 0.22;
      const ar = isSummit ? 72 : 56;
      const aHalo = ctx.createRadialGradient(ax, ay, ar * 0.5, ax, ay, ar * 4.5);
      aHalo.addColorStop(0, 'rgba(254, 249, 195, 0.55)');
      aHalo.addColorStop(0.28, 'rgba(251, 191, 36, 0.24)');
      aHalo.addColorStop(0.62, 'rgba(56, 189, 248, 0.12)');
      aHalo.addColorStop(1, 'rgba(11, 25, 56, 0)');
      ctx.fillStyle = aHalo;
      ctx.beginPath();
      ctx.arc(ax, ay, ar * 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Diagonal Dawn God-Rays sweeping from the Astral Moons
      ctx.save();
      for (let ray = 0; ray < 5; ray++) {
        const rx = ax - 240 + ray * 120 + Math.sin(time * 0.3 + ray) * 20;
        const rGrad = ctx.createLinearGradient(rx, 0, rx - 140, viewportH);
        rGrad.addColorStop(0, 'rgba(254, 243, 199, 0.13)');
        rGrad.addColorStop(0.6, 'rgba(251, 191, 36, 0.04)');
        rGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.moveTo(rx, 0);
        ctx.lineTo(rx + 68, 0);
        ctx.lineTo(rx - 120, viewportH);
        ctx.lineTo(rx - 196, viewportH);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Revolving Golden Celestial Armillary Rings encircling the Primary Pearl Moon
      ctx.save();
      ctx.translate(ax, ay);
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.lineWidth = 2.2;
      ctx.save();
      ctx.rotate(time * 0.12);
      ctx.beginPath();
      ctx.ellipse(0, 0, ar * 2.15, ar * 0.62, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.save();
      ctx.rotate(-time * 0.09);
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.38)';
      ctx.beginPath();
      ctx.ellipse(0, 0, ar * 1.75, ar * 0.5, -0.45, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
      ctx.restore();

      // Primary Pearl Moon + Orbiting Smaller Golden Companion Moon
      const pearlGrad = ctx.createRadialGradient(ax - ar * 0.2, ay - ar * 0.2, 4, ax, ay, ar);
      pearlGrad.addColorStop(0, '#fffbeb');
      pearlGrad.addColorStop(0.65, '#fde68a');
      pearlGrad.addColorStop(1, '#bae6fd');
      ctx.fillStyle = pearlGrad;
      ctx.beginPath();
      ctx.arc(ax, ay, ar, 0, Math.PI * 2);
      ctx.fill();
      const subX = ax + Math.cos(time * 0.25) * ar * 1.65;
      const subY = ay + Math.sin(time * 0.25) * ar * 0.55 - 16;
      ctx.fillStyle = '#fef3c7';
      ctx.beginPath();
      ctx.arc(subX, subY, ar * 0.32, 0, Math.PI * 2);
      ctx.fill();

      // Layer 2: Sunlit Rose-Gold & Pearlescent Silk Clouds drifting continuously
      const cSpan = 560;
      const cDrift = -((camX * 0.03 + time * 15) % cSpan);
      for (let x = cDrift - cSpan; x < viewportW + cSpan; x += cSpan) {
        const cy = viewportH * 0.34 + Math.sin(x * 0.01) * 12;
        ctx.fillStyle = 'rgba(254, 243, 199, 0.24)';
        ctx.beginPath();
        ctx.ellipse(x + 150, cy - 6, 138, 22, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 295, cy - 14, 165, 30, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 430, cy - 4, 128, 20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(139, 99, 105, 0.26)';
        ctx.beginPath();
        ctx.ellipse(x + 156, cy + 5, 142, 20, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 300, cy - 2, 168, 26, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 434, cy + 6, 130, 18, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Layer 3: Sunlit Snow-Gold Alpine Peaks & Soaring Alabaster Sky-Cathedral Domes (camX * 0.075)
      const farSpan = 540;
      const farShift = -(((camX * 0.075) % farSpan) + farSpan) % farSpan;
      for (let x = farShift - farSpan; x < viewportW + farSpan; x += farSpan) {
        const mGrad = ctx.createLinearGradient(0, viewportH * 0.26, 0, viewportH);
        mGrad.addColorStop(0, '#5a638c');
        mGrad.addColorStop(0.5, '#323b5e');
        mGrad.addColorStop(1, '#1a2340');
        ctx.fillStyle = mGrad;
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 95, viewportH * 0.48);
        ctx.lineTo(x + 175, viewportH * 0.31);
        ctx.lineTo(x + 255, viewportH * 0.52);
        ctx.lineTo(x + 355, viewportH * 0.38);
        ctx.lineTo(x + 425, viewportH * 0.25);
        ctx.lineTo(x + 500, viewportH * 0.49);
        ctx.lineTo(x + farSpan, viewportH);
        ctx.closePath();
        ctx.fill();

        // Warm golden sunlit snow ridge highlights
        ctx.fillStyle = 'rgba(254, 243, 199, 0.26)';
        ctx.beginPath();
        ctx.moveTo(x + 425, viewportH * 0.25);
        ctx.lineTo(x + 394, viewportH * 0.39);
        ctx.lineTo(x + 426, viewportH * 0.36);
        ctx.lineTo(x + 452, viewportH * 0.42);
        ctx.closePath();
        ctx.fill();

        // Soaring Alabaster Sky-Cathedral Observatory & Golden Dome on the Alpine Crest!
        const cx = x + 150;
        const cy = viewportH * 0.31;
        ctx.fillStyle = '#384166';
        ctx.fillRect(cx, cy, 56, 110);
        // Golden cathedral dome & spire finial
        ctx.fillStyle = '#d9a441';
        ctx.beginPath();
        ctx.arc(cx + 28, cy, 24, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(cx + 26, cy - 42, 4, 22);
        // Sweeping marble flying buttress wings
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.35)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 16);
        ctx.quadraticCurveTo(cx - 26, cy + 28, cx - 32, cy + 68);
        ctx.moveTo(cx + 56, cy + 16);
        ctx.quadraticCurveTo(cx + 82, cy + 28, cx + 88, cy + 68);
        ctx.stroke();
        ctx.fillStyle = 'rgba(254, 240, 138, 0.65)';
        ctx.fillRect(cx + 14, cy + 18, 6, 16);
        ctx.fillRect(cx + 36, cy + 18, 6, 16);
      }

      // Layer 4: Grand Alabaster Marble Colonnades & Levitating Crystal Obelisks (camX * 0.16)
      const midSpan = 480;
      const midShift = -(((camX * 0.16) % midSpan) + midSpan) % midSpan;
      for (let x = midShift - midSpan; x < viewportW + midSpan; x += midSpan) {
        const baseTop = viewportH * 0.54;
        // Broken marble gallery frieze & classical triumphal arches
        ctx.fillStyle = '#253152';
        ctx.fillRect(x, baseTop + 34, midSpan, viewportH - baseTop);
        ctx.fillStyle = 'rgba(254, 243, 199, 0.32)';
        ctx.fillRect(x, baseTop + 30, midSpan, 5);

        // Levitating Glacier-Crystal Obelisk bobbing gently with a golden halo!
        const bob = Math.sin(time * 1.9 + x * 0.01) * 11;
        const ox = x + 240;
        const oy = baseTop - 36 + bob;
        ctx.fillStyle = 'rgba(186, 230, 253, 0.58)';
        ctx.beginPath();
        ctx.moveTo(ox, oy - 48);
        ctx.lineTo(ox + 18, oy);
        ctx.lineTo(ox, oy + 40);
        ctx.lineTo(ox - 18, oy);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.62)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(ox, oy, 30, 9, -0.18, 0, Math.PI * 2);
        ctx.stroke();

        // Sunlit Classical Marble Arches cut through the viaduct
        for (let a = 0; a < 3; a++) {
          const ax = x + 42 + a * 152;
          const ay = baseTop + 72;
          const aGlow = ctx.createLinearGradient(ax, ay, ax, viewportH * 0.92);
          aGlow.addColorStop(0, 'rgba(254, 243, 199, 0.24)');
          aGlow.addColorStop(0.55, 'rgba(56, 189, 248, 0.18)');
          aGlow.addColorStop(1, 'rgba(26, 35, 64, 0.72)');
          ctx.fillStyle = aGlow;
          ctx.beginPath();
          ctx.moveTo(ax, viewportH);
          ctx.lineTo(ax, ay + 40);
          ctx.arc(ax + 40, ay + 40, 40, Math.PI, 0);
          ctx.lineTo(ax + 80, viewportH);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.36)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Layer 5: Winged Alabaster Angel Statues, Gilded Astrolabe Plinths & Pearlescent Mist (camX * 0.29)
      const nearSpan = 420;
      const nearShift = -(((camX * 0.29) % nearSpan) + nearSpan) % nearSpan;
      for (let x = nearShift - nearSpan; x < viewportW + nearSpan; x += nearSpan) {
        const gb = viewportH * 0.92;
        const sx = x + 130;
        ctx.fillStyle = '#1b2644';
        ctx.fillRect(sx - 24, gb - 58, 48, 58);
        // Winged marble seraph statue silhouette
        ctx.beginPath();
        ctx.moveTo(sx - 16, gb - 58);
        ctx.lineTo(sx - 12, gb - 122);
        ctx.lineTo(sx, gb - 142);
        ctx.lineTo(sx + 12, gb - 122);
        ctx.lineTo(sx + 16, gb - 58);
        ctx.closePath();
        ctx.fill();
        // Sweeping alabaster angel wings
        ctx.beginPath();
        ctx.moveTo(sx - 10, gb - 114);
        ctx.quadraticCurveTo(sx - 56, gb - 148, sx - 42, gb - 80);
        ctx.moveTo(sx + 10, gb - 114);
        ctx.quadraticCurveTo(sx + 56, gb - 148, sx + 42, gb - 80);
        ctx.fill();
        ctx.strokeStyle = 'rgba(254, 243, 199, 0.36)';
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Gilded Astrolabe Pedestal Monument
        const px = x + 315;
        ctx.fillStyle = '#192340';
        ctx.fillRect(px - 14, gb - 80, 28, 80);
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(px, gb - 104, 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(px, gb - 104, 22, 8, time * 0.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Warm Pearlescent Horizon Mist
      const mistGrad = ctx.createLinearGradient(0, viewportH * 0.68, 0, viewportH);
      mistGrad.addColorStop(0, 'rgba(254, 243, 199, 0)');
      mistGrad.addColorStop(0.55, 'rgba(253, 230, 138, 0.14)');
      mistGrad.addColorStop(1, 'rgba(224, 242, 254, 0.24)');
      ctx.fillStyle = mistGrad;
      ctx.beginPath();
      ctx.moveTo(0, viewportH);
      for (let mx = 0; mx <= viewportW + 40; mx += 40) {
        const mh = Math.sin((mx + camX * 0.22 + time * 20) * 0.01) * 16;
        ctx.lineTo(mx, viewportH * 0.79 + mh);
      }
      ctx.lineTo(viewportW, viewportH);
      ctx.closePath();
      ctx.fill();

      // Layer 6: Shimmering Diamond-Gold Stardust & Gentle Snowflakes
      for (let s = 0; s < 52; s++) {
        const isGold = s % 3 === 0;
        const sx =
          (((s * 101 - camX * (isGold ? 0.22 : 0.3) - time * (isGold ? 28 : 48)) % (viewportW + 40)) + viewportW + 40) %
            (viewportW + 40) -
          20;
        const sy = ((s * 61 + time * (isGold ? 46 : 74)) % (viewportH + 30)) - 15;
        ctx.fillStyle = isGold ? 'rgba(254, 240, 138, 0.78)' : 'rgba(240, 249, 255, 0.68)';
        ctx.beginPath();
        ctx.arc(sx, sy, isGold ? 2.1 : 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // DESIGN I: MOONLIT GOTHIC SAPPHIRE (Full Silver Moon, Aurora & Frozen Ruins)
    // ═══════════════════════════════════════════════════════════════════════════
    // ── Layer 1A: Deep Nocturnal Starfield ──
    for (let st = 0; st < 48; st++) {
      const sx = ((st * 137 + 41 - camX * 0.015) % viewportW + viewportW) % viewportW;
      const sy = (st * 67 + 19) % Math.floor(viewportH * 0.48);
      const tw = 0.28 + Math.sin(time * (1.8 + (st % 4) * 0.6) + st * 2.1) * 0.34;
      ctx.fillStyle = st % 5 === 0 ? `rgba(186, 230, 253, ${tw})` : `rgba(241, 245, 249, ${tw * 0.85})`;
      const sr = st % 7 === 0 ? 2.1 : 1.2;
      ctx.fillRect(sx, sy, sr, sr);
    }

    // ── Layer 1B: Giant Luminous Winter Moon with Atmospheric Ice Halo (SotN signature!) ──
    const moonX = isSummit
      ? viewportW * 0.5
      : viewportW * 0.72 - ((camX * 0.018) % (viewportW * 0.25));
    const moonY = isSummit ? viewportH * 0.22 : viewportH * 0.2;
    const moonR = isSummit ? 84 : 62;

    const haloGrad = ctx.createRadialGradient(moonX, moonY, moonR * 0.7, moonX, moonY, moonR * 3.8);
    haloGrad.addColorStop(0, 'rgba(186, 230, 253, 0.36)');
    haloGrad.addColorStop(0.32, 'rgba(56, 189, 248, 0.16)');
    haloGrad.addColorStop(0.68, 'rgba(99, 102, 241, 0.07)');
    haloGrad.addColorStop(1, 'rgba(6, 21, 41, 0)');
    ctx.fillStyle = haloGrad;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Subtle 22-degree ice-crystal moon-ring
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.14)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 1.92, 0, Math.PI * 2);
    ctx.stroke();

    const moonDisk = ctx.createRadialGradient(
      moonX - moonR * 0.25,
      moonY - moonR * 0.25,
      moonR * 0.1,
      moonX,
      moonY,
      moonR
    );
    moonDisk.addColorStop(0, '#f8fafc');
    moonDisk.addColorStop(0.62, '#dbeafe');
    moonDisk.addColorStop(1, '#7dd3fc');
    ctx.fillStyle = moonDisk;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fill();
    // Subtle lunar mare craters for painterly gothic feel
    ctx.fillStyle = 'rgba(100, 149, 200, 0.18)';
    ctx.beginPath();
    ctx.arc(moonX - moonR * 0.22, moonY - moonR * 0.14, moonR * 0.26, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.26, moonY + moonR * 0.18, moonR * 0.2, 0, Math.PI * 2);
    ctx.arc(moonX + moonR * 0.04, moonY - moonR * 0.32, moonR * 0.14, 0, Math.PI * 2);
    ctx.fill();

    // ── Layer 1C: 3 Undulating Northern Aurora Borealis Curtains with Vertical Shimmer Rays ──
    const auroraBands = [
      { yBase: 0.13, amp: 32, freq: 0.0055, speed: 0.65, h: 120, c0: 'rgba(52, 211, 153, 0.22)', c1: 'rgba(56, 189, 248, 0.0)' },
      { yBase: 0.2, amp: 26, freq: 0.0072, speed: -0.5, h: 105, c0: 'rgba(56, 189, 248, 0.2)', c1: 'rgba(129, 140, 248, 0.0)' },
      { yBase: 0.25, amp: 20, freq: 0.0048, speed: 0.85, h: 90, c0: 'rgba(167, 139, 250, 0.16)', c1: 'rgba(30, 58, 138, 0.0)' },
    ];
    for (let b = 0; b < auroraBands.length; b++) {
      const ab = auroraBands[b];
      const yTop = viewportH * ab.yBase;
      const aGrad = ctx.createLinearGradient(0, yTop - 20, 0, yTop + ab.h);
      aGrad.addColorStop(0, ab.c1);
      aGrad.addColorStop(0.35, ab.c0);
      aGrad.addColorStop(1, ab.c1);
      ctx.fillStyle = aGrad;
      ctx.beginPath();
      ctx.moveTo(0, yTop + ab.h);
      for (let ax = 0; ax <= viewportW + 40; ax += 40) {
        const wave =
          Math.sin(ax * ab.freq + time * ab.speed + b * 1.9 - camX * 0.0005) * ab.amp +
          Math.cos(ax * ab.freq * 1.9 - time * ab.speed * 0.7) * (ab.amp * 0.35);
        ctx.lineTo(ax, yTop + wave);
      }
      ctx.lineTo(viewportW, yTop + ab.h);
      ctx.closePath();
      ctx.fill();
    }

    // ── Layer 2: Continuously Moving Moonlight-Backlit Storm Clouds (True SotN Animated Sky!) ──
    const cloudSpan = 560;
    const cloudDriftFar = -((camX * 0.032 + time * 14) % cloudSpan);
    for (let x = cloudDriftFar - cloudSpan; x < viewportW + cloudSpan; x += cloudSpan) {
      const cy = viewportH * 0.28 + Math.sin(x * 0.01) * 14;
      // Silver moonlit upper cloud rim
      ctx.fillStyle = 'rgba(186, 230, 253, 0.14)';
      ctx.beginPath();
      ctx.ellipse(x + 150, cy - 6, 130, 26, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 280, cy - 16, 155, 34, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 410, cy - 4, 125, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      // Deep slate-indigo storm cloud belly
      ctx.fillStyle = 'rgba(15, 28, 56, 0.42)';
      ctx.beginPath();
      ctx.ellipse(x + 155, cy + 4, 135, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 285, cy - 4, 160, 32, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 415, cy + 6, 128, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const cloudDriftNear = -((camX * 0.055 + time * 24) % 480);
    for (let x = cloudDriftNear - 480; x < viewportW + 480; x += 480) {
      const cy = viewportH * 0.41;
      ctx.fillStyle = 'rgba(30, 58, 102, 0.22)';
      ctx.beginPath();
      ctx.ellipse(x + 160, cy, 150, 20, 0, 0, Math.PI * 2);
      ctx.ellipse(x + 310, cy - 8, 130, 18, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // ── Layer 3: Far Jagged Glacial Peaks & Distant Ruined Gothic Citadel Spires (camX * 0.075) ──
    const farSpan = 520;
    const farShift = -(((camX * 0.075) % farSpan) + farSpan) % farSpan;
    for (let x = farShift - farSpan; x < viewportW + farSpan; x += farSpan) {
      // Mountain ridge silhouette
      const mGrad = ctx.createLinearGradient(0, viewportH * 0.24, 0, viewportH);
      mGrad.addColorStop(0, '#173257');
      mGrad.addColorStop(0.55, '#0d2140');
      mGrad.addColorStop(1, '#071326');
      ctx.fillStyle = mGrad;
      ctx.beginPath();
      ctx.moveTo(x, viewportH);
      ctx.lineTo(x + 85, viewportH * 0.46);
      ctx.lineTo(x + 155, viewportH * 0.3);
      ctx.lineTo(x + 225, viewportH * 0.52);
      ctx.lineTo(x + 315, viewportH * 0.38);
      ctx.lineTo(x + 385, viewportH * 0.24);
      ctx.lineTo(x + 460, viewportH * 0.48);
      ctx.lineTo(x + farSpan, viewportH);
      ctx.closePath();
      ctx.fill();

      // Moonlit snow-ridge edge highlight on the left-facing slopes
      ctx.fillStyle = 'rgba(186, 230, 253, 0.16)';
      ctx.beginPath();
      ctx.moveTo(x + 155, viewportH * 0.3);
      ctx.lineTo(x + 132, viewportH * 0.42);
      ctx.lineTo(x + 158, viewportH * 0.4);
      ctx.lineTo(x + 178, viewportH * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x + 385, viewportH * 0.24);
      ctx.lineTo(x + 358, viewportH * 0.38);
      ctx.lineTo(x + 386, viewportH * 0.35);
      ctx.lineTo(x + 412, viewportH * 0.41);
      ctx.closePath();
      ctx.fill();

      // Distant Ruined Gothic Castle Keep perched on the crag!
      const kx = x + 360;
      const ky = viewportH * 0.25;
      ctx.fillStyle = '#0c1d38';
      // Central cathedral keep + twin needle spires + broken battlement wing
      ctx.fillRect(kx, ky, 48, 120);
      ctx.fillRect(kx - 28, ky + 32, 28, 92);
      ctx.fillRect(kx + 48, ky + 44, 34, 80);
      // Tall pointed gothic roof spires
      ctx.beginPath();
      ctx.moveTo(kx - 2, ky);
      ctx.lineTo(kx + 12, ky - 56);
      ctx.lineTo(kx + 24, ky);
      ctx.moveTo(kx + 24, ky);
      ctx.lineTo(kx + 38, ky - 42);
      ctx.lineTo(kx + 50, ky);
      ctx.moveTo(kx - 30, ky + 32);
      ctx.lineTo(kx - 16, ky - 6);
      ctx.lineTo(kx - 2, ky + 32);
      ctx.fill();
      // Faint glowing amber/cyan gothic lancet windows in the distant keep
      ctx.fillStyle = 'rgba(253, 224, 71, 0.48)';
      ctx.fillRect(kx + 11, ky + 18, 4, 12);
      ctx.fillRect(kx + 29, ky + 22, 4, 12);
      ctx.fillStyle = 'rgba(125, 211, 252, 0.55)';
      ctx.fillRect(kx - 16, ky + 48, 3, 9);
      ctx.fillRect(kx + 60, ky + 58, 3, 9);
    }

    // ── Layer 4: Mid-Distance Sunken Gothic Ruins, Crumbling Viaduct Arches & Frozen Falls (camX * 0.16) ──
    const midSpan = 460;
    const midShift = -(((camX * 0.16) % midSpan) + midSpan) % midSpan;
    for (let x = midShift - midSpan; x < viewportW + midSpan; x += midSpan) {
      const baseTop = viewportH * 0.52;
      // Ruined gothic aqueduct & shattered cathedral wall silhouette
      ctx.fillStyle = '#0a1930';
      ctx.fillRect(x, baseTop + 34, midSpan, viewportH - baseTop);
      // Broken battlements & jagged ruined upper masonry crest
      ctx.beginPath();
      ctx.moveTo(x, baseTop + 36);
      ctx.lineTo(x + 28, baseTop + 12);
      ctx.lineTo(x + 56, baseTop + 12);
      ctx.lineTo(x + 68, baseTop + 34);
      ctx.lineTo(x + 126, baseTop + 34);
      ctx.lineTo(x + 148, baseTop - 36);
      ctx.lineTo(x + 178, baseTop - 52);
      ctx.lineTo(x + 206, baseTop - 18);
      ctx.lineTo(x + 228, baseTop + 34);
      ctx.lineTo(x + 318, baseTop + 34);
      ctx.lineTo(x + 336, baseTop - 16);
      ctx.lineTo(x + 382, baseTop - 6);
      ctx.lineTo(x + 404, baseTop + 34);
      ctx.lineTo(x + midSpan, baseTop + 34);
      ctx.lineTo(x + midSpan, viewportH);
      ctx.lineTo(x, viewportH);
      ctx.closePath();
      ctx.fill();

      // Moonlit cyan snow-rim along ruined masonry ledges
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 28, baseTop + 12);
      ctx.lineTo(x + 56, baseTop + 12);
      ctx.moveTo(x + 148, baseTop - 36);
      ctx.lineTo(x + 178, baseTop - 52);
      ctx.moveTo(x + 336, baseTop - 16);
      ctx.lineTo(x + 382, baseTop - 6);
      ctx.stroke();

      // Carved Pointed Gothic Ruin Arches cut through the viaduct (showing aurora glow behind!)
      for (let a = 0; a < 3; a++) {
        const ax = x + 46 + a * 145;
        const ay = baseTop + 68;
        const archGlow = ctx.createLinearGradient(ax, ay, ax, viewportH * 0.92);
        archGlow.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
        archGlow.addColorStop(0.55, 'rgba(15, 36, 70, 0.35)');
        archGlow.addColorStop(1, 'rgba(6, 18, 36, 0.72)');
        ctx.fillStyle = archGlow;
        ctx.beginPath();
        ctx.moveTo(ax, viewportH);
        ctx.lineTo(ax, ay + 46);
        ctx.quadraticCurveTo(ax, ay, ax + 40, ay - 20);
        ctx.quadraticCurveTo(ax + 80, ay, ax + 80, ay + 46);
        ctx.lineTo(ax + 80, viewportH);
        ctx.closePath();
        ctx.fill();
        // Delicate ruined stone arch molding + hanging icicles inside arch
        ctx.strokeStyle = 'rgba(148, 197, 238, 0.22)';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = 'rgba(186, 230, 253, 0.26)';
        for (let ic = 0; ic < 3; ic++) {
          const icx = ax + 20 + ic * 20;
          const icy = ay + 6 - (ic === 1 ? 14 : 0);
          ctx.beginPath();
          ctx.moveTo(icx - 3, icy);
          ctx.lineTo(icx, icy + 16 + (ic % 2) * 8);
          ctx.lineTo(icx + 3, icy);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Shattered Rose Window Tracery inside the taller ruined spire!
      const rx = x + 174;
      const ry = baseTop + 6;
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.3)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(rx, ry, 20, 0, Math.PI * 2);
      ctx.stroke();
      for (let sp = 0; sp < 6; sp++) {
        const ang = (sp / 6) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(ang) * 20, ry + Math.sin(ang) * 20);
        ctx.stroke();
      }

      // Shimmering Frozen Glacier Waterfall cascading down the ruined cliff
      const wfX = x + 346;
      const wfPulse = 0.24 + Math.sin(time * 3.2 + x * 0.01) * 0.08;
      const wfGrad = ctx.createLinearGradient(wfX, baseTop + 20, wfX, viewportH);
      wfGrad.addColorStop(0, `rgba(224, 242, 254, ${wfPulse + 0.14})`);
      wfGrad.addColorStop(0.5, `rgba(125, 211, 252, ${wfPulse})`);
      wfGrad.addColorStop(1, 'rgba(56, 189, 248, 0.04)');
      ctx.fillStyle = wfGrad;
      ctx.fillRect(wfX, baseTop + 20, 18, viewportH - baseTop);
      ctx.fillStyle = 'rgba(240, 249, 255, 0.28)';
      ctx.fillRect(wfX + 5, baseTop + 20, 4, viewportH - baseTop);
    }

    // ── Layer 5: Near Parallax Broken Obelisks, Weathered Knight Statues & Winter Cypress (camX * 0.29) ──
    const nearSpan = 420;
    const nearShift = -(((camX * 0.29) % nearSpan) + nearSpan) % nearSpan;
    for (let x = nearShift - nearSpan; x < viewportW + nearSpan; x += nearSpan) {
      const groundBase = viewportH * 0.92;
      // Weathered Gothic Hooded Warden Statue on a Cracked Pedestal
      const sx = x + 110;
      ctx.fillStyle = '#071326';
      ctx.fillRect(sx - 24, groundBase - 56, 48, 56);
      ctx.fillRect(sx - 28, groundBase - 62, 56, 8);
      // Hooded cloak silhouette + upright frozen greatsword
      ctx.beginPath();
      ctx.moveTo(sx - 18, groundBase - 62);
      ctx.lineTo(sx - 14, groundBase - 124);
      ctx.lineTo(sx, groundBase - 144);
      ctx.lineTo(sx + 14, groundBase - 124);
      ctx.lineTo(sx + 18, groundBase - 62);
      ctx.closePath();
      ctx.fill();
      // Moonlight rim highlight on statue shoulder & sword blade
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.24)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(sx, groundBase - 144);
      ctx.lineTo(sx - 14, groundBase - 124);
      ctx.lineTo(sx - 18, groundBase - 62);
      ctx.moveTo(sx, groundBase - 114);
      ctx.lineTo(sx, groundBase - 62);
      ctx.stroke();

      // Broken Rune Obelisk + Gnarled Snow-Rimmed Dead Winter Pines
      const ox = x + 286;
      ctx.fillStyle = '#061122';
      ctx.beginPath();
      ctx.moveTo(ox - 16, groundBase);
      ctx.lineTo(ox - 11, groundBase - 112);
      ctx.lineTo(ox + 9, groundBase - 96);
      ctx.lineTo(ox + 16, groundBase);
      ctx.closePath();
      ctx.fill();
      // Faint pulsing ice-rune carved into the broken obelisk
      const runePulse = 0.26 + Math.sin(time * 2.5 + x * 0.02) * 0.14;
      ctx.fillStyle = `rgba(56, 189, 248, ${runePulse})`;
      ctx.fillRect(ox - 2, groundBase - 86, 4, 22);
      ctx.fillRect(ox - 7, groundBase - 76, 14, 3);

      // Snow-laden gnarled winter pine silhouette
      const tx = x + 365;
      ctx.fillStyle = '#061020';
      ctx.fillRect(tx - 4, groundBase - 110, 8, 110);
      for (let tier = 0; tier < 4; tier++) {
        const ty = groundBase - 42 - tier * 24;
        const tw = 34 - tier * 6;
        ctx.beginPath();
        ctx.moveTo(tx, ty - 28);
        ctx.lineTo(tx + tw, ty + 6);
        ctx.lineTo(tx - tw, ty + 6);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.16)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(tx, ty - 28);
        ctx.lineTo(tx - tw * 0.85, ty + 2);
        ctx.stroke();
      }
    }

    // ── Layer 5B: Rolling Horizontal Frost-Mist Ribbons drifting across the lower ruins ──
    const mistSpan = 600;
    const mistDrift = -((camX * 0.24 + time * 26) % mistSpan);
    const mistGrad = ctx.createLinearGradient(0, viewportH * 0.68, 0, viewportH);
    mistGrad.addColorStop(0, 'rgba(186, 230, 253, 0)');
    mistGrad.addColorStop(0.55, 'rgba(125, 211, 252, 0.11)');
    mistGrad.addColorStop(1, 'rgba(186, 230, 253, 0.22)');
    ctx.fillStyle = mistGrad;
    ctx.beginPath();
    ctx.moveTo(0, viewportH);
    for (let mx = 0; mx <= viewportW + 40; mx += 40) {
      const mh = Math.sin((mx - mistDrift) * 0.011 + time * 0.7) * 18;
      ctx.lineTo(mx, viewportH * 0.78 + mh);
    }
    ctx.lineTo(viewportW, viewportH);
    ctx.closePath();
    ctx.fill();

    // ── Layer 6: Multi-Depth Wind-Swept Snow Flurries & Shimmering Ice-Crystal Dust ──
    for (let s = 0; s < 54; s++) {
      const isNear = s >= 34;
      const speedX = isNear ? 92 : 42;
      const speedY = isNear ? 128 : 64;
      const parallax = isNear ? 0.36 : 0.16;
      const sx =
        (((s * 97 - camX * parallax - time * speedX) % (viewportW + 40)) + viewportW + 40) %
          (viewportW + 40) -
        20;
      const sy = ((s * 63 + time * speedY) % (viewportH + 30)) - 15;
      if (isNear) {
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.68)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + 6, sy - 7);
        ctx.stroke();
      } else {
        ctx.fillStyle = s % 6 === 0 ? 'rgba(125, 211, 252, 0.65)' : 'rgba(224, 242, 254, 0.52)';
        ctx.beginPath();
        ctx.arc(sx, sy, 1.3 + (s % 2) * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }

  if (env === 'barbaric') {
    // IRONHORN BLOODLANDS PARALLAX: Red-Sky Steppe Mesas, Giant Mammoth-Tusk Gates & Rising War-Embers!
    const farShift = -(camX * 0.08) % 480;
    ctx.fillStyle = '#29120d';
    for (let x = farShift - 480; x < viewportW + 480; x += 480) {
      ctx.beginPath();
      ctx.moveTo(x, viewportH);
      ctx.lineTo(x + 80, viewportH * 0.48);
      ctx.lineTo(x + 230, viewportH * 0.45);
      ctx.lineTo(x + 310, viewportH * 0.68);
      ctx.lineTo(x + 410, viewportH * 0.5);
      ctx.lineTo(x + 480, viewportH);
      ctx.closePath();
      ctx.fill();
      // Colossal curved mammoth tusk silhouette
      ctx.strokeStyle = 'rgba(254, 243, 199, 0.22)';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(x + 155, viewportH * 0.76);
      ctx.quadraticCurveTo(x + 125, viewportH * 0.56, x + 175, viewportH * 0.44);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(249, 115, 22, 0.65)';
    for (let e = 0; e < 24; e++) {
      const ex = ((e * 113 - camX * 0.16 + time * 26) % (viewportW + 40) + viewportW + 40) % (viewportW + 40) - 20;
      const ey = ((viewportH - ((e * 73 + time * 68) % viewportH)) + viewportH) % viewportH;
      ctx.fillRect(ex, ey, 2.5, 2.5);
    }
    ctx.restore();
    return;
  }

  if (env === 'dragon') {
    if (stage.dragonExterior) {
      // OUTDOOR DRAGON COVE APPROACH: Moonlit Sea Twilight, Jagged Karst Sea-Stacks, Ocean Tide & Soaring Cranes!
      // Soft coastal stars
      ctx.fillStyle = 'rgba(226, 248, 245, 0.6)';
      for (let s = 0; s < 26; s++) {
        const sx = ((s * 173) % viewportW);
        const sy = ((s * 67) % Math.floor(viewportH * 0.42));
        const tw = 0.4 + Math.sin(time * 2.1 + s * 1.4) * 0.35;
        ctx.globalAlpha = tw;
        ctx.fillRect(sx, sy, s % 3 === 0 ? 2.5 : 1.5, s % 3 === 0 ? 2.5 : 1.5);
      }
      ctx.globalAlpha = 1;

      // Pale sea-moon glowing above the coastal mist
      const moonX = viewportW * 0.72 - camX * 0.014;
      const moonY = viewportH * 0.2;
      const moonHalo = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 125);
      moonHalo.addColorStop(0, 'rgba(209, 250, 229, 0.42)');
      moonHalo.addColorStop(0.45, 'rgba(94, 234, 212, 0.14)');
      moonHalo.addColorStop(1, 'rgba(94, 234, 212, 0)');
      ctx.fillStyle = moonHalo;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 125, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ecfdf5';
      ctx.beginPath();
      ctx.arc(moonX, moonY, 26, 0, Math.PI * 2);
      ctx.fill();

      // Far coastal dragon-spine headland & jagged karst sea-stacks
      const farShift = -(camX * 0.06) % 540;
      ctx.fillStyle = '#122936';
      for (let x = farShift - 540; x < viewportW + 540; x += 540) {
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 65, viewportH * 0.42);
        ctx.lineTo(x + 130, viewportH * 0.56);
        ctx.lineTo(x + 215, viewportH * 0.25);
        ctx.lineTo(x + 285, viewportH * 0.49);
        ctx.lineTo(x + 370, viewportH * 0.32);
        ctx.lineTo(x + 455, viewportH * 0.58);
        ctx.lineTo(x + 540, viewportH);
        ctx.closePath();
        ctx.fill();
      }

      // Shimmering open coastal sea & rolling teal swells
      const seaY = viewportH * 0.68;
      const seaGrad = ctx.createLinearGradient(0, seaY, 0, viewportH);
      seaGrad.addColorStop(0, 'rgba(13, 66, 74, 0.78)');
      seaGrad.addColorStop(0.5, 'rgba(8, 43, 52, 0.92)');
      seaGrad.addColorStop(1, 'rgba(5, 24, 32, 0.98)');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, seaY, viewportW, viewportH - seaY);

      // Moonlit sea-wave glints
      ctx.strokeStyle = 'rgba(153, 246, 228, 0.28)';
      ctx.lineWidth = 2;
      for (let wRow = 0; wRow < 5; wRow++) {
        const wy = seaY + 14 + wRow * 24;
        const shift = (time * (18 + wRow * 5) - camX * (0.09 + wRow * 0.02)) % 180;
        for (let wx = shift - 180; wx < viewportW + 180; wx += 180) {
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.quadraticCurveTo(wx + 36, wy - 4, wx + 72, wy);
          ctx.stroke();
        }
      }

      // Mid-ground sea-stack silhouettes with protruding giant fossil ribs
      const midShift = -(camX * 0.14) % 440;
      ctx.fillStyle = '#0c1f29';
      for (let x = midShift - 440; x < viewportW + 440; x += 440) {
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.lineTo(x + 70, viewportH * 0.56);
        ctx.lineTo(x + 150, viewportH * 0.72);
        ctx.lineTo(x + 260, viewportH * 0.46);
        ctx.lineTo(x + 350, viewportH * 0.66);
        ctx.lineTo(x + 440, viewportH);
        ctx.closePath();
        ctx.fill();
        // Distant bleached dragon rib silhouette jutting out of sea-stack
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.25)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + 250, viewportH * 0.5);
        ctx.quadraticCurveTo(x + 286, viewportH * 0.36, x + 318, viewportH * 0.44);
        ctx.stroke();
      }

      // Drifting sea-mist bank & soaring coastal cranes
      const mistShift = (time * 12 - camX * 0.1) % (viewportW + 360);
      ctx.fillStyle = 'rgba(204, 251, 241, 0.08)';
      for (let c = 0; c < 6; c++) {
        const cx = ((mistShift + c * 260) % (viewportW + 360)) - 180;
        const cy = viewportH * (0.56 + (c % 3) * 0.08);
        ctx.beginPath();
        ctx.ellipse(cx, cy, 130, 20, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(240, 253, 250, 0.72)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 5; i++) {
        const bx = ((i * 230 + time * (26 + i * 5)) % (viewportW + 120)) - 60;
        const by = viewportH * (0.16 + (i % 3) * 0.1) + Math.sin(time * 1.4 + i * 2) * 12;
        const flap = Math.sin(time * 4.4 + i * 1.9) * 7;
        ctx.beginPath();
        ctx.moveTo(bx - 16, by - flap);
        ctx.quadraticCurveTo(bx - 6, by - 5 - flap * 0.3, bx, by);
        ctx.quadraticCurveTo(bx + 6, by - 5 - flap * 0.3, bx + 16, by - flap);
        ctx.stroke();
      }
      ctx.restore();
      return;
    }

    // SUBTERRANEAN DRAGON-BONE COVE PARALLAX (Depths 1 -> 5: Outer Tide-Grotto -> Ossuary -> Slumbering Elder Wyrm Lair!)
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));

    // Far cavernous walls & colossal silhouette dragon rib-arches receding into the cove
    const farShift = -(camX * 0.08) % 440;
    const farWall = ['#10252a', '#0c1f24', '#09181d', '#110b15', '#0d060e'][depth - 1];
    ctx.fillStyle = farWall;
    for (let x = farShift - 440; x < viewportW + 440; x += 440) {
      // Cavern buttress column
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 95, 0);
      ctx.lineTo(x + 72, viewportH * 0.38);
      ctx.lineTo(x + 110, viewportH);
      ctx.lineTo(x, viewportH);
      ctx.closePath();
      ctx.fill();

      // Giant distant curved dragon-rib arch spanning the far cavern!
      ctx.strokeStyle =
        depth >= 4
          ? 'rgba(214, 211, 209, 0.13)'
          : depth >= 2
            ? 'rgba(203, 213, 225, 0.18)'
            : 'rgba(186, 230, 253, 0.16)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(x + 90, viewportH);
      ctx.quadraticCurveTo(x + 225, viewportH * 0.12, x + 390, viewportH * 0.92);
      ctx.stroke();
    }

    // Depth 1: Soft shafts of coastal moonlight piercing down through sea-cave sinkholes!
    if (depth === 1) {
      const shaftShift = -(camX * 0.11) % 520;
      for (let sx = shaftShift - 520; sx < viewportW + 520; sx += 520) {
        const sGrad = ctx.createLinearGradient(sx + 160, 0, sx + 280, viewportH * 0.85);
        sGrad.addColorStop(0, 'rgba(153, 246, 228, 0.18)');
        sGrad.addColorStop(1, 'rgba(153, 246, 228, 0)');
        ctx.fillStyle = sGrad;
        ctx.beginPath();
        ctx.moveTo(sx + 140, 0);
        ctx.lineTo(sx + 230, 0);
        ctx.lineTo(sx + 340, viewportH);
        ctx.lineTo(sx + 190, viewportH);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Mid-ground jagged cavern rock spires & distant cultist shrine silhouettes
    const midShift = -(camX * 0.15) % 380;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = midShift - 380; x < viewportW + 380; x += 380) {
      ctx.beginPath();
      ctx.moveTo(x, viewportH);
      ctx.lineTo(x + 75, viewportH * 0.56);
      ctx.lineTo(x + 175, viewportH * 0.7);
      ctx.lineTo(x + 275, viewportH * 0.48);
      ctx.lineTo(x + 380, viewportH);
      ctx.closePath();
      ctx.fill();

      // Distant hanging cultist censer glow in the ossuary depths
      if (depth >= 2) {
        const lx = x + 275;
        const ly = viewportH * 0.45 + Math.sin(time * 1.5 + x * 0.01) * 5;
        const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 28);
        glow.addColorStop(0, depth >= 4 ? 'rgba(251, 191, 36, 0.42)' : 'rgba(52, 211, 153, 0.36)');
        glow.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(lx, ly, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = theme.parallaxColor;
      }
    }

    // Drifting ghostly sea-cove / incense haze
    const mistShift = (time * 9 - camX * 0.1) % (viewportW + 340);
    ctx.fillStyle = depth >= 4 ? 'rgba(245, 158, 11, 0.06)' : 'rgba(52, 211, 153, 0.09)';
    for (let c = 0; c < 5; c++) {
      const cx = ((mistShift + c * 280) % (viewportW + 340)) - 170;
      const cy = viewportH * (0.52 + (c % 3) * 0.12);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 130, 22, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Rising jade spirit-motes & cultist incense embers (amber intensifies closer to the sleeping dragon!)
    const moteCount = 12 + depth * 4;
    for (let i = 0; i < moteCount; i++) {
      const px = ((i * 97 + time * (16 + depth * 3) - camX * 0.12) % (viewportW + 60) + (viewportW + 60)) % (viewportW + 60) - 30;
      const py = viewportH - (((i * 67 + time * (14 + (i % 3) * 6)) % (viewportH * 0.92)));
      const useAmber = depth >= 4 ? i % 3 !== 0 : i % 3 === 0;
      ctx.fillStyle = useAmber ? 'rgba(251, 191, 36, 0.58)' : 'rgba(52, 211, 153, 0.52)';
      ctx.beginPath();
      ctx.arc(px, py, useAmber ? 2.4 : 2.0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'mushroom') {
    // MUSHROOM KINGDOM PARALLAX: Colossal Bioluminescent Toadstool Canopy Forest & Drifting Spores!
    const farShift = -(camX * 0.1) % 360;
    for (let x = farShift - 360; x < viewportW + 360; x += 360) {
      const capY = viewportH * 0.44 + ((Math.abs(Math.floor(x)) * 13) % 70);
      // Giant silhouette stalk
      ctx.fillStyle = theme.parallaxColor;
      ctx.fillRect(x + 145, capY, 44, viewportH - capY);
      // Enormous fungal umbrella dome
      ctx.beginPath();
      ctx.ellipse(x + 167, capY + 8, 125, 58, 0, Math.PI, 0);
      ctx.fill();
      // Bioluminescent glowing spots on distant canopy dome
      ctx.fillStyle = 'rgba(52, 211, 153, 0.3)';
      ctx.beginPath();
      ctx.arc(x + 118, capY - 22, 11, 0, Math.PI * 2);
      ctx.arc(x + 178, capY - 34, 14, 0, Math.PI * 2);
      ctx.arc(x + 225, capY - 16, 9, 0, Math.PI * 2);
      ctx.fill();
    }
    // Floating luminous fungal spores rising through the air
    for (let i = 0; i < 22; i++) {
      const cycle = (time * 0.14 + i * 0.19) % 1;
      const sx = ((i * 89 + Math.sin(time * 1.1 + i * 1.6) * 32) % viewportW + viewportW) % viewportW;
      const sy = viewportH * (0.98 - cycle * 0.85);
      ctx.fillStyle = i % 2 === 0
        ? `rgba(52, 211, 153, ${(1 - cycle) * 0.65})`
        : `rgba(232, 121, 249, ${(1 - cycle) * 0.58})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 2.5 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'alien') {
    // ALIEN SHIP PARALLAX: Deep Cosmic Starfield, Glowing Nebula Clouds & Hull Observation Girders!
    for (let i = 0; i < 55; i++) {
      const sx = ((i * 101 - camX * 0.03) % viewportW + viewportW) % viewportW;
      const sy = (i * 67 + 13) % (viewportH * 0.82);
      const tw = 0.3 + Math.sin(time * 3 + i * 1.3) * 0.45;
      ctx.fillStyle = i % 4 === 0 ? `rgba(103, 232, 249, ${tw})` : `rgba(226, 232, 240, ${tw})`;
      ctx.fillRect(sx, sy, i % 5 === 0 ? 2.5 : 1.5, i % 5 === 0 ? 2.5 : 1.5);
    }
    // Swirling cosmic nebula wash
    const neb = ctx.createRadialGradient(
      viewportW * 0.32,
      viewportH * 0.36,
      20,
      viewportW * 0.32,
      viewportH * 0.36,
      viewportW * 0.42
    );
    neb.addColorStop(0, 'rgba(6, 182, 212, 0.2)');
    neb.addColorStop(0.5, 'rgba(168, 85, 247, 0.12)');
    neb.addColorStop(1, 'rgba(2, 6, 23, 0)');
    ctx.fillStyle = neb;
    ctx.fillRect(0, 0, viewportW, viewportH);

    // Distant angled starship superstructure beams
    const ribShift = -(camX * 0.14) % 340;
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.72)';
    ctx.lineWidth = 14;
    for (let x = ribShift - 340; x < viewportW + 340; x += 340) {
      ctx.beginPath();
      ctx.moveTo(x, viewportH);
      ctx.lineTo(x + 95, viewportH * 0.12);
      ctx.lineTo(x + 190, viewportH);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'cemetery') {
    // WEEPING NECROPOLIS PARALLAX: Distinct per-room haunted graveyard, belfry, catacomb, mausoleum & phylactery vistas!
    const hillShift = -(camX * 0.1) % 420;
    ctx.fillStyle = theme.parallaxColor;
    if (rn === 1) {
      // Room 1 · Moonlit Graveyard: Rolling cemetery knolls, gnarled weeping willows & distant iron abbey spires
      for (let x = hillShift - 420; x < viewportW + 420; x += 420) {
        ctx.beginPath();
        ctx.moveTo(x, viewportH);
        ctx.quadraticCurveTo(x + 210, viewportH * 0.56, x + 420, viewportH);
        ctx.closePath();
        ctx.fill();
        // Gnarled weeping willow trunk & swaying hanging boughs
        const tx = x + 115;
        ctx.fillRect(tx - 8, viewportH * 0.46, 16, viewportH * 0.54);
        ctx.beginPath();
        ctx.arc(tx, viewportH * 0.44, 54, Math.PI, 0);
        ctx.fill();
        ctx.strokeStyle = theme.parallaxColor;
        ctx.lineWidth = 3;
        for (let b = -42; b <= 42; b += 14) {
          const sway = Math.sin(time * 1.4 + (x + b) * 0.02) * 8;
          ctx.beginPath();
          ctx.moveTo(tx + b, viewportH * 0.44);
          ctx.quadraticCurveTo(tx + b + sway * 0.6, viewportH * 0.58, tx + b + sway, viewportH * 0.7);
          ctx.stroke();
        }
        // Silhouetted mausoleum spire & tall stone cross
        ctx.fillRect(x + 286, viewportH * 0.48, 62, viewportH * 0.52);
        ctx.beginPath();
        ctx.moveTo(x + 276, viewportH * 0.48);
        ctx.lineTo(x + 317, viewportH * 0.3);
        ctx.lineTo(x + 358, viewportH * 0.48);
        ctx.closePath();
        ctx.fill();
        // Pale lantern window slit inside distant mausoleum
        ctx.fillStyle = theme.windowColor;
        ctx.fillRect(x + 311, viewportH * 0.54, 12, 28);
        ctx.fillStyle = theme.parallaxColor;
      }
    } else if (rn === 2) {
      // Room 2 · Bell-Tower Ossuary: Colossal distant belfries with swinging bronze bells & violet lancet windows
      for (let x = hillShift - 420; x < viewportW + 420; x += 420) {
        ctx.fillRect(x + 40, viewportH * 0.18, 128, viewportH * 0.82);
        ctx.beginPath();
        ctx.moveTo(x + 28, viewportH * 0.18);
        ctx.lineTo(x + 104, viewportH * 0.04);
        ctx.lineTo(x + 180, viewportH * 0.18);
        ctx.closePath();
        ctx.fill();
        // Open arched belfry cutout + gently swinging giant bell silhouette
        ctx.fillStyle = theme.windowColor;
        ctx.beginPath();
        ctx.arc(x + 104, viewportH * 0.33, 34, Math.PI, 0);
        ctx.lineTo(x + 138, viewportH * 0.5);
        ctx.lineTo(x + 70, viewportH * 0.5);
        ctx.closePath();
        ctx.fill();
        const bellSway = Math.sin(time * 1.5 + x * 0.01) * 9;
        ctx.fillStyle = theme.parallaxColor;
        ctx.beginPath();
        ctx.moveTo(x + 92 + bellSway, viewportH * 0.34);
        ctx.lineTo(x + 116 + bellSway, viewportH * 0.34);
        ctx.lineTo(x + 126 + bellSway, viewportH * 0.46);
        ctx.lineTo(x + 82 + bellSway, viewportH * 0.46);
        ctx.closePath();
        ctx.fill();
        // Secondary narrow spire
        ctx.fillRect(x + 270, viewportH * 0.34, 72, viewportH * 0.66);
      }
    } else if (rn === 3 || rn === 4) {
      // Rooms 3 & 4 · Sunken Catacombs / Mausoleum of Hollows: Deep vaulted ossuary buttresses & glowing soul-vein arches
      const vaultShift = -(camX * 0.14) % 340;
      for (let x = vaultShift - 340; x < viewportW + 340; x += 340) {
        ctx.fillStyle = theme.parallaxColor;
        ctx.fillRect(x, viewportH * 0.16, 48, viewportH * 0.84);
        ctx.beginPath();
        ctx.arc(x + 170, viewportH * 0.44, 122, Math.PI, 0);
        ctx.lineWidth = 22;
        ctx.strokeStyle = theme.parallaxColor;
        ctx.stroke();
        // Distant luminous ossuary window / weeping statue silhouette
        ctx.fillStyle = theme.windowColor;
        ctx.beginPath();
        ctx.arc(x + 170, viewportH * 0.36, 26, Math.PI, 0);
        ctx.lineTo(x + 196, viewportH * 0.64);
        ctx.lineTo(x + 144, viewportH * 0.64);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // Room 5 · Arch-Necromancer Ossuary: Colossal dual-ring rotating phylactery summoning circle & bone-ribbed cathedral spires
      const cx = viewportW * 0.5;
      const cy = viewportH * 0.36;
      const aura = ctx.createRadialGradient(cx, cy, 24, cx, cy, 210);
      aura.addColorStop(0, 'rgba(94, 234, 212, 0.34)');
      aura.addColorStop(0.5, 'rgba(168, 85, 247, 0.22)');
      aura.addColorStop(1, 'rgba(88, 28, 135, 0)');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 210, 0, Math.PI * 2);
      ctx.fill();
      // Rotating outer and inner necromantic rune rings
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.22);
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.48)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 128, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 8; k++) {
        const a = (k * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 112, Math.sin(a) * 112);
        ctx.lineTo(Math.cos(a) * 140, Math.sin(a) * 140);
        ctx.stroke();
      }
      ctx.rotate(-time * 0.55);
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.52)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.arc(0, 0, 84, 0, Math.PI * 2);
      ctx.stroke();
      // Inscribed hexagram
      for (let t0 = 0; t0 < 2; t0++) {
        ctx.beginPath();
        for (let v = 0; v <= 3; v++) {
          const a = (v * Math.PI * 2) / 3 + t0 * (Math.PI / 3);
          const px = Math.cos(a) * 82;
          const py = Math.sin(a) * 82;
          if (v === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();
    }

    // Spectral floating violet-teal soul wisps + low drifting graveyard mist
    const lowMist = ctx.createLinearGradient(0, viewportH * 0.68, 0, viewportH);
    lowMist.addColorStop(0, 'rgba(45, 212, 191, 0)');
    lowMist.addColorStop(1, rn === 3 ? 'rgba(20, 184, 166, 0.22)' : 'rgba(126, 34, 206, 0.2)');
    ctx.fillStyle = lowMist;
    ctx.fillRect(0, viewportH * 0.68, viewportW, viewportH * 0.32);

    for (let i = 0; i < 20; i++) {
      const cycle = (time * 0.18 + i * 0.17) % 1;
      const wx = ((i * 97 + Math.sin(time * 1.2 + i) * 34) % viewportW + viewportW) % viewportW;
      const wy = viewportH * (0.96 - cycle * 0.78);
      ctx.fillStyle = i % 2 === 0
        ? `rgba(192, 132, 252, ${(1 - cycle) * 0.6})`
        : `rgba(94, 234, 212, ${(1 - cycle) * 0.56})`;
      ctx.beginPath();
      ctx.arc(wx, wy, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'foundry') {
    // =========================================================================
    // BRIMSTONE SANCTUM PARALLAX — 5 Escalating Volcanic Foundry Zones!
    // =========================================================================
    // Distant volcanic caldera basalt crags + cascading lava falls
    const peakShift = -(camX * 0.1) % 440;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = peakShift - 440; x < viewportW + 440; x += 440) {
      ctx.beginPath();
      ctx.moveTo(x, viewportH);
      ctx.lineTo(x + 95, viewportH * 0.34);
      ctx.lineTo(x + 215, viewportH * 0.56);
      ctx.lineTo(x + 340, viewportH * 0.24);
      ctx.lineTo(x + 440, viewportH);
      ctx.closePath();
      ctx.fill();

      // Cascading glowing lava waterfall down volcanic peak
      const lx = x + 336;
      const shimmer = 0.72 + Math.sin(time * 5 + x * 0.02) * 0.22;
      const lavaG = ctx.createLinearGradient(lx, viewportH * 0.3, lx, viewportH);
      lavaG.addColorStop(0, `rgba(253, 224, 71, ${0.42 * shimmer})`);
      lavaG.addColorStop(0.35, `rgba(249, 115, 22, ${0.48 * shimmer})`);
      lavaG.addColorStop(1, 'rgba(220, 38, 38, 0.16)');
      ctx.fillStyle = lavaG;
      ctx.fillRect(lx - 9, viewportH * 0.3, 18, viewportH * 0.7);
      ctx.fillStyle = theme.parallaxColor;
    }

    if (rn === 1) {
      // ROOM 1 · SMELTING CAUSEWAY: Distant black-iron smelter viaduct arches & smoking foundry chimneys
      const midShift = -(camX * 0.18) % 360;
      for (let x = midShift - 360; x < viewportW + 360; x += 360) {
        ctx.fillStyle = '#1d0b08';
        ctx.fillRect(x + 42, viewportH * 0.44, 48, viewportH * 0.56);
        ctx.fillRect(x + 220, viewportH * 0.32, 34, viewportH * 0.68);
        // Glowing smelter stack vent glow
        const stackGlow = ctx.createRadialGradient(x + 237, viewportH * 0.32, 4, x + 237, viewportH * 0.32, 62);
        stackGlow.addColorStop(0, 'rgba(251, 146, 60, 0.45)');
        stackGlow.addColorStop(1, 'rgba(234, 88, 12, 0)');
        ctx.fillStyle = stackGlow;
        ctx.beginPath();
        ctx.arc(x + 237, viewportH * 0.32, 62, 0, Math.PI * 2);
        ctx.fill();
        // Distant arched viaduct span
        ctx.strokeStyle = 'rgba(124, 45, 18, 0.55)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(x + 154, viewportH * 0.62, 68, Math.PI, 0);
        ctx.stroke();
      }
    } else if (rn === 2) {
      // ROOM 2 · MOLTEN CRUCIBLE: Colossal suspended tilting crucibles pouring white-hot rivers of ore!
      const crucShift = -(camX * 0.16) % 420;
      for (let x = crucShift - 420; x < viewportW + 420; x += 420) {
        const cx = x + 190;
        const tilt = Math.sin(time * 1.1 + x * 0.01) * 0.16 + 0.14;
        // Heavy suspension chains
        ctx.strokeStyle = 'rgba(120, 113, 108, 0.42)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 48, 0);
        ctx.lineTo(cx - 42, viewportH * 0.36);
        ctx.moveTo(cx + 48, 0);
        ctx.lineTo(cx + 42, viewportH * 0.36);
        ctx.stroke();
        // Tilting crucible cauldron silhouette
        ctx.save();
        ctx.translate(cx, viewportH * 0.38);
        ctx.rotate(tilt);
        ctx.fillStyle = '#240b0e';
        ctx.beginPath();
        ctx.moveTo(-54, -22);
        ctx.lineTo(54, -22);
        ctx.lineTo(38, 42);
        ctx.lineTo(-38, 42);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(253, 224, 71, 0.65)';
        ctx.fillRect(-48, -24, 96, 7);
        ctx.restore();
        // Pouring white-orange molten stream into magma basin below
        const pourG = ctx.createLinearGradient(cx + 44, viewportH * 0.38, cx + 44, viewportH);
        pourG.addColorStop(0, 'rgba(254, 240, 138, 0.72)');
        pourG.addColorStop(0.5, 'rgba(249, 115, 22, 0.48)');
        pourG.addColorStop(1, 'rgba(220, 38, 38, 0.12)');
        ctx.fillStyle = pourG;
        ctx.fillRect(cx + 38, viewportH * 0.38, 12, viewportH * 0.62);
      }
    } else if (rn === 3) {
      // ROOM 3 · ANVIL CHASM: Swinging giant counterweight forge-hammers & titanic hanging chains!
      const chShift = -(camX * 0.16) % 440;
      for (let x = chShift - 440; x < viewportW + 440; x += 440) {
        const hx = x + 210;
        const swing = Math.sin(time * 1.45 + x * 0.015) * 0.24;
        ctx.save();
        ctx.translate(hx, 0);
        ctx.rotate(swing);
        ctx.strokeStyle = 'rgba(120, 113, 108, 0.44)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, viewportH * 0.52);
        ctx.stroke();
        // Colossal dark-iron counterweight hammer head
        ctx.fillStyle = '#23140b';
        ctx.fillRect(-44, viewportH * 0.48, 88, 46);
        ctx.fillStyle = 'rgba(251, 146, 60, 0.48)';
        ctx.fillRect(-36, viewportH * 0.51, 72, 6);
        ctx.restore();
      }
    } else if (rn === 4) {
      // ROOM 4 · FURNACE VAULT: Titanic rotating brass foundry flywheels & blazing blast-furnace grates!
      const gearShift = -(camX * 0.15) % 380;
      for (let x = gearShift - 380; x < viewportW + 380; x += 380) {
        const gx = x + 180;
        const gy = viewportH * 0.44;
        ctx.save();
        ctx.translate(gx, gy);
        ctx.rotate(time * 0.45 * (Math.floor(x / 380) % 2 === 0 ? 1 : -1));
        ctx.strokeStyle = 'rgba(180, 83, 9, 0.38)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 74, 0, Math.PI * 2);
        ctx.stroke();
        for (let sp = 0; sp < 6; sp++) {
          const a = (sp / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 76, Math.sin(a) * 76);
          ctx.stroke();
        }
        ctx.restore();
        // Blazing furnace core behind wheel
        const fGlow = ctx.createRadialGradient(gx, gy, 8, gx, gy, 95);
        fGlow.addColorStop(0, 'rgba(249, 115, 22, 0.34)');
        fGlow.addColorStop(1, 'rgba(185, 28, 28, 0)');
        ctx.fillStyle = fGlow;
        ctx.beginPath();
        ctx.arc(gx, gy, 95, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      // ROOM 5 · HEART OF THE CALDERA: Giant rotating Runic Forge-Heart Seal & blazing caldera corona!
      const cx = viewportW * 0.5;
      const cy = viewportH * 0.34;
      const corona = ctx.createRadialGradient(cx, cy, 34, cx, cy, 220);
      corona.addColorStop(0, 'rgba(254, 240, 138, 0.55)');
      corona.addColorStop(0.42, 'rgba(249, 115, 22, 0.36)');
      corona.addColorStop(1, 'rgba(185, 28, 28, 0)');
      ctx.fillStyle = corona;
      ctx.beginPath();
      ctx.arc(cx, cy, 220, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.35);
      ctx.strokeStyle = 'rgba(251, 146, 60, 0.58)';
      ctx.lineWidth = 4;
      ctx.setLineDash([18, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, 112, 0, Math.PI * 2);
      ctx.stroke();
      ctx.rotate(-time * 0.8);
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.52)';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([10, 8]);
      ctx.beginPath();
      ctx.arc(0, 0, 76, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Rising magma under-glow haze
    const magmaMist = ctx.createLinearGradient(0, viewportH * 0.62, 0, viewportH);
    magmaMist.addColorStop(0, 'rgba(249, 115, 22, 0)');
    magmaMist.addColorStop(1, rn === 5 ? 'rgba(234, 88, 12, 0.38)' : 'rgba(234, 88, 12, 0.28)');
    ctx.fillStyle = magmaMist;
    ctx.fillRect(0, viewportH * 0.62, viewportW, viewportH * 0.38);

    // Floating incandescent cinder sparks
    const emberCount = rn === 5 ? 34 : 24;
    for (let i = 0; i < emberCount; i++) {
      const cycle = (time * 0.3 + i * 0.13) % 1;
      const ex = ((i * 79 + Math.sin(time * 2.4 + i) * 32) % viewportW + viewportW) % viewportW;
      const ey = viewportH * (1 - cycle * 0.94);
      ctx.fillStyle =
        i % 3 === 0
          ? `rgba(254, 240, 138, ${(1 - cycle) * 0.82})`
          : `rgba(251, 146, 60, ${(1 - cycle) * 0.72})`;
      ctx.fillRect(ex, ey, i % 4 === 0 ? 3.5 : 2.5, i % 4 === 0 ? 3.5 : 2.5);
    }
    ctx.restore();
    return;
  }

  if (env === 'eclipse') {
    // ECLIPSE CITADEL PARALLAX: Giant Black Solar Eclipse w/ Blazing Crimson Corona & Floating Obsidian Spires
    const cx = viewportW * 0.5;
    const cy = viewportH * 0.26;
    const corona = ctx.createRadialGradient(cx, cy, 48, cx, cy, 175);
    corona.addColorStop(0, 'rgba(255, 46, 99, 0.65)');
    corona.addColorStop(0.45, 'rgba(190, 18, 60, 0.24)');
    corona.addColorStop(1, 'rgba(190, 18, 60, 0)');
    ctx.fillStyle = corona;
    ctx.beginPath();
    ctx.arc(cx, cy, 175, 0, Math.PI * 2);
    ctx.fill();

    // Black eclipsed core
    ctx.fillStyle = '#07030a';
    ctx.beginPath();
    ctx.arc(cx, cy, 50, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ff2e63';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    const spireShift = -(camX * 0.14) % 340;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = spireShift - 340; x < viewportW + 340; x += 340) {
      ctx.fillRect(x + 50, viewportH * 0.42, 46, viewportH * 0.58);
      ctx.beginPath();
      ctx.moveTo(x + 42, viewportH * 0.42);
      ctx.lineTo(x + 73, viewportH * 0.22);
      ctx.lineTo(x + 104, viewportH * 0.42);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (isGoblin) {
    // =========================================================================
    // GOBLIN DARK FORTRESS PARALLAX (5 Escalating Dark Descent Wings!)
    // =========================================================================
    if (rn === 1) {
      // STAGE 1: Fortress Entrance — Dark Storm-Ash Sky, Towering Black-Iron Bastion, Gallows Cages & Watchtowers
      const farShift = -(camX * 0.06) % 520;
      for (let x = farShift - 520; x < viewportW + 520; x += 520) {
        // Looming black-iron fortress curtain wall & spiked merlons
        ctx.fillStyle = '#0d100d';
        ctx.fillRect(x, viewportH * 0.54, 520, viewportH * 0.46);
        for (let b = 0; b < 10; b++) {
          const bx = x + b * 52;
          ctx.fillRect(bx, viewportH * 0.48, 32, viewportH * 0.07);
          ctx.beginPath();
          ctx.moveTo(bx + 11, viewportH * 0.48);
          ctx.lineTo(bx + 16, viewportH * 0.43);
          ctx.lineTo(bx + 21, viewportH * 0.48);
          ctx.closePath();
          ctx.fill();
        }
        // Towering dark watchtower with jutting gallows beam & hanging gibbet cage!
        const tx = x + 200;
        ctx.fillStyle = '#111510';
        ctx.fillRect(tx, viewportH * 0.22, 98, viewportH * 0.78);
        ctx.fillRect(tx - 18, viewportH * 0.2, 134, 22);
        // Gallows beam + swaying silhouette cage outside fortress wall
        ctx.fillRect(tx + 96, viewportH * 0.28, 62, 7);
        const sway = Math.sin(time * 1.6 + x * 0.01) * 5;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(tx + 146, viewportH * 0.29);
        ctx.lineTo(tx + 146 + sway, viewportH * 0.41);
        ctx.stroke();
        ctx.strokeRect(tx + 134 + sway, viewportH * 0.41, 24, 34);
        // Jagged iron crown spikes
        for (let sp = -14; sp <= 108; sp += 22) {
          ctx.beginPath();
          ctx.moveTo(tx + sp, viewportH * 0.2);
          ctx.lineTo(tx + sp + 5, viewportH * 0.13);
          ctx.lineTo(tx + sp + 10, viewportH * 0.2);
          ctx.closePath();
          ctx.fill();
        }
        // Dim blood-amber watchfire glow
        const flicker = 0.76 + Math.sin(time * 6.5 + x * 0.02) * 0.24;
        const glow = ctx.createRadialGradient(tx + 49, viewportH * 0.19, 4, tx + 49, viewportH * 0.19, 64);
        glow.addColorStop(0, `rgba(234, 88, 12, ${0.42 * flicker})`);
        glow.addColorStop(1, 'rgba(185, 28, 28, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(tx + 49, viewportH * 0.19, 64, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(220, 38, 38, 0.48)';
        ctx.fillRect(tx + 24, viewportH * 0.34, 9, 24);
        ctx.fillRect(tx + 64, viewportH * 0.34, 9, 24);
      }

      // Mid-ground dark spiked log palisade & warning skulls on pikes
      const midShift = -(camX * 0.14) % 280;
      ctx.fillStyle = theme.parallaxColor;
      for (let x = midShift - 280; x < viewportW + 280; x += 280) {
        for (let s = 0; s < 8; s++) {
          const sx = x + s * 35;
          const topY = viewportH * (0.64 + (s % 2) * 0.03);
          ctx.beginPath();
          ctx.moveTo(sx, viewportH);
          ctx.lineTo(sx, topY + 18);
          ctx.lineTo(sx + 15, topY);
          ctx.lineTo(sx + 31, topY + 18);
          ctx.lineTo(sx + 31, viewportH);
          ctx.closePath();
          ctx.fill();
        }
        // Tattered blood-red war-pennant
        const wave = Math.sin(time * 4.2 + x * 0.03) * 8;
        ctx.fillStyle = '#291d14';
        ctx.fillRect(x + 128, viewportH * 0.46, 6, viewportH * 0.24);
        ctx.fillStyle = 'rgba(127, 29, 29, 0.78)';
        ctx.beginPath();
        ctx.moveTo(x + 134, viewportH * 0.47);
        ctx.lineTo(x + 184, viewportH * 0.5 + wave * 0.6);
        ctx.lineTo(x + 134, viewportH * 0.55);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = theme.parallaxColor;
      }

      // Blowing storm ash & dim embers
      for (let i = 0; i < 18; i++) {
        const cycle = (time * 0.2 + i * 0.17) % 1;
        const ex = ((i * 119 - time * 32) % viewportW + viewportW) % viewportW;
        const ey = viewportH * (0.94 - cycle * 0.82);
        ctx.fillStyle = i % 3 === 0 ? `rgba(234, 88, 12, ${(1 - cycle) * 0.55})` : `rgba(148, 163, 184, ${(1 - cycle) * 0.28})`;
        ctx.fillRect(ex, ey, 2.5, 2.5);
      }
    } else if (rn === 2) {
      // STAGE 2: Inside the Fortress — Soot-Black Inner Walls, Bridged Murder-Holes & Hanging Gibbets
      const shift = -(camX * 0.12) % 440;
      for (let x = shift - 440; x < viewportW + 440; x += 440) {
        ctx.fillStyle = theme.parallaxColor;
        ctx.fillRect(x + 24, viewportH * 0.2, 86, viewportH * 0.8);
        ctx.fillRect(x + 276, viewportH * 0.24, 92, viewportH * 0.76);
        ctx.fillRect(x + 110, viewportH * 0.42, 166, 26);
        // Hanging gibbet cage suspended beneath inner fortress bridge
        const sway = Math.sin(time * 1.4 + x * 0.01) * 6;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.42)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 193, viewportH * 0.46);
        ctx.lineTo(x + 193 + sway, viewportH * 0.6);
        ctx.stroke();
        ctx.strokeRect(x + 177 + sway, viewportH * 0.6, 32, 42);
        // Slit windows & dim forge haze
        ctx.fillStyle = 'rgba(220, 38, 38, 0.42)';
        ctx.fillRect(x + 56, viewportH * 0.32, 10, 24);
        ctx.fillRect(x + 314, viewportH * 0.36, 10, 24);
        const fGlow = ctx.createRadialGradient(x + 195, viewportH * 0.82, 8, x + 195, viewportH * 0.82, 96);
        fGlow.addColorStop(0, 'rgba(185, 28, 28, 0.24)');
        fGlow.addColorStop(1, 'rgba(185, 28, 28, 0)');
        ctx.fillStyle = fGlow;
        ctx.beginPath();
        ctx.arc(x + 195, viewportH * 0.82, 96, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = 0; i < 14; i++) {
        const cycle = (time * 0.22 + i * 0.21) % 1;
        const ex = ((i * 97 + Math.sin(time + i) * 24) % viewportW + viewportW) % viewportW;
        const ey = viewportH * (1 - cycle * 0.86);
        ctx.fillStyle = `rgba(234, 88, 12, ${(1 - cycle) * 0.5})`;
        ctx.fillRect(ex, ey, 2.5, 2.5);
      }
    } else if (rn === 3) {
      // STAGE 3: The Barracks & Flesh-Kennels — Cramped Dark Timber Bunks, Glowing Kennel Eyes & Bubbling Cauldrons
      const shift = -(camX * 0.14) % 380;
      for (let x = shift - 380; x < viewportW + 380; x += 380) {
        ctx.fillStyle = theme.parallaxColor;
        // Heavy timber barracks frame & double-tier bunk rack silhouette
        ctx.fillRect(x + 20, viewportH * 0.24, 150, viewportH * 0.76);
        ctx.fillStyle = '#090c0a';
        ctx.fillRect(x + 34, viewportH * 0.34, 122, 54);
        ctx.fillRect(x + 34, viewportH * 0.52, 122, 54);
        // Iron kennel bars + eerie blinking goblin eyes peering from dark recesses!
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 2.5;
        for (let b = 0; b < 5; b++) {
          const bx = x + 46 + b * 24;
          ctx.beginPath();
          ctx.moveTo(bx, viewportH * 0.52);
          ctx.lineTo(bx, viewportH * 0.52 + 54);
          ctx.stroke();
        }
        const blink = Math.sin(time * 2.1 + x * 0.02) > -0.75 ? 1 : 0;
        if (blink) {
          ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
          ctx.fillRect(x + 62, viewportH * 0.58, 3, 3);
          ctx.fillRect(x + 71, viewportH * 0.58, 3, 3);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.55)';
          ctx.fillRect(x + 114, viewportH * 0.4, 3, 3);
          ctx.fillRect(x + 123, viewportH * 0.4, 3, 3);
        }
        // Dangling meat-chains & sickly green cauldron fume glow
        const sway = Math.sin(time * 1.9 + x * 0.01) * 6;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.36)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x + 275, viewportH * 0.16);
        ctx.lineTo(x + 275 + sway, viewportH * 0.48);
        ctx.stroke();
        const glow = ctx.createRadialGradient(x + 275, viewportH * 0.78, 6, x + 275, viewportH * 0.78, 88);
        glow.addColorStop(0, 'rgba(74, 222, 128, 0.2)');
        glow.addColorStop(1, 'rgba(74, 222, 128, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(x + 275, viewportH * 0.78, 88, 0, Math.PI * 2);
        ctx.fill();
      }
      const fog = ctx.createLinearGradient(0, viewportH * 0.74, 0, viewportH);
      fog.addColorStop(0, 'rgba(22, 163, 74, 0)');
      fog.addColorStop(1, 'rgba(22, 163, 74, 0.14)');
      ctx.fillStyle = fog;
      ctx.fillRect(0, viewportH * 0.74, viewportW, viewportH * 0.26);
    } else if (rn === 4) {
      // STAGE 4: The Hanging Prisons & Captive Vaults — Pitch-Dark Dungeon Abyss Filled With Swaying Hanging Iron Cages!
      const shift = -(camX * 0.12) % 340;
      for (let x = shift - 340; x < viewportW + 340; x += 340) {
        // Deep shadowed prison cell-block wall
        ctx.fillStyle = theme.parallaxColor;
        ctx.fillRect(x, viewportH * 0.16, 340, viewportH * 0.84);
        ctx.fillStyle = '#07080a';
        ctx.fillRect(x + 38, viewportH * 0.34, 110, 150);
        // Recessed dungeon cell iron bars
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.42)';
        ctx.lineWidth = 3;
        for (let b = 0; b <= 4; b++) {
          ctx.beginPath();
          ctx.moveTo(x + 48 + b * 22, viewportH * 0.34);
          ctx.lineTo(x + 48 + b * 22, viewportH * 0.34 + 150);
          ctx.stroke();
        }
        // Two staggered hanging iron cages swaying in the dungeon void!
        for (let c = 0; c < 2; c++) {
          const cx = x + (c === 0 ? 210 : 285);
          const cy = viewportH * (c === 0 ? 0.42 : 0.56);
          const sway = Math.sin(time * (1.3 + c * 0.4) + x * 0.015 + c) * (7 + c * 3);
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.44)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(cx, 0);
          ctx.lineTo(cx + sway, cy);
          ctx.stroke();
          // Cage box + dark captive silhouette inside
          ctx.fillStyle = 'rgba(9, 11, 16, 0.82)';
          ctx.fillRect(cx + sway - 18, cy, 36, 48);
          if (c === 0) {
            ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
            ctx.beginPath();
            ctx.arc(cx + sway, cy + 20, 7, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillRect(cx + sway - 9, cy + 27, 18, 19);
          }
          ctx.strokeStyle = 'rgba(100, 116, 139, 0.56)';
          ctx.strokeRect(cx + sway - 18, cy, 36, 48);
          ctx.beginPath();
          ctx.moveTo(cx + sway - 6, cy);
          ctx.lineTo(cx + sway - 6, cy + 48);
          ctx.moveTo(cx + sway + 6, cy);
          ctx.lineTo(cx + sway + 6, cy + 48);
          ctx.stroke();
        }
        // Faint sickly crimson-green prison lantern haze
        const haze = ctx.createRadialGradient(x + 210, viewportH * 0.65, 6, x + 210, viewportH * 0.65, 115);
        haze.addColorStop(0, 'rgba(153, 27, 27, 0.22)');
        haze.addColorStop(0.6, 'rgba(34, 197, 94, 0.08)');
        haze.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = haze;
        ctx.beginPath();
        ctx.arc(x + 210, viewportH * 0.65, 115, 0, Math.PI * 2);
        ctx.fill();
      }
      // Damp dungeon mist drifting low
      const mist = ctx.createLinearGradient(0, viewportH * 0.72, 0, viewportH);
      mist.addColorStop(0, 'rgba(15, 23, 42, 0)');
      mist.addColorStop(1, 'rgba(15, 23, 42, 0.45)');
      ctx.fillStyle = mist;
      ctx.fillRect(0, viewportH * 0.72, viewportW, viewportH * 0.28);
    } else {
      // STAGE 5: THE MACABRE RITUAL — Old God Sanctum! Pitch-Dark Void, Writhing Old God Tentacles, Eldritch Eyes & Suspended Cages!
      const cx = viewportW * 0.52;
      const cy = viewportH * 0.48;

      // Deep blood-crimson abyssal glow pulsing from the subterranean rift
      const pulse = 0.78 + Math.sin(time * 2.2) * 0.22;
      const abyss = ctx.createRadialGradient(cx, cy, 18, cx, cy, viewportW * 0.48);
      abyss.addColorStop(0, `rgba(185, 28, 28, ${0.34 * pulse})`);
      abyss.addColorStop(0.45, 'rgba(69, 10, 10, 0.24)');
      abyss.addColorStop(0.75, 'rgba(20, 83, 45, 0.08)');
      abyss.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = abyss;
      ctx.fillRect(0, 0, viewportW, viewportH);

      // Colossal Writhing Old God Shadow-Tentacles emerging from the abyss behind the sanctum!
      for (let tIdx = 0; tIdx < 8; tIdx++) {
        const side = tIdx % 2 === 0 ? -1 : 1;
        const lane = Math.floor(tIdx / 2);
        const baseX = cx + side * (70 + lane * 88);
        const wave1 = Math.sin(time * (1.1 + lane * 0.22) + tIdx * 1.4) * (34 + lane * 10);
        const wave2 = Math.cos(time * (0.9 + lane * 0.18) + tIdx * 2.1) * (46 + lane * 12);
        ctx.strokeStyle = lane < 2 ? 'rgba(12, 8, 14, 0.88)' : 'rgba(28, 12, 18, 0.72)';
        ctx.lineWidth = 24 - lane * 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(baseX, viewportH + 20);
        ctx.bezierCurveTo(
          baseX + wave1,
          viewportH * 0.66,
          baseX + side * 42 - wave2 * 0.7,
          viewportH * 0.36,
          baseX + side * (80 + lane * 18) + wave2,
          viewportH * (0.14 + lane * 0.07)
        );
        ctx.stroke();
      }

      // Horrifying Cluster of Glowing Eldritch Old God Eyes Opening in the Darkness!
      const eyes = [
        { ox: 0, oy: -48, r: 22 },
        { ox: -78, oy: -18, r: 14 },
        { ox: 82, oy: -22, r: 15 },
        { ox: -44, oy: -98, r: 11 },
        { ox: 48, oy: -94, r: 12 },
        { ox: -124, oy: -62, r: 9 },
        { ox: 128, oy: -58, r: 9 },
      ];
      for (let i = 0; i < eyes.length; i++) {
        const e = eyes[i];
        const blink = Math.max(0.18, Math.sin(time * (1.3 + i * 0.23) + i * 1.7) * 0.5 + 0.65);
        const ex = cx + e.ox;
        const ey = cy + e.oy;
        const eg = ctx.createRadialGradient(ex, ey, 2, ex, ey, e.r * 2.4);
        eg.addColorStop(0, `rgba(255, 30, 66, ${0.55 * blink})`);
        eg.addColorStop(1, 'rgba(185, 28, 28, 0)');
        ctx.fillStyle = eg;
        ctx.beginPath();
        ctx.arc(ex, ey, e.r * 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = `rgba(254, 202, 202, ${0.82 * blink})`;
        ctx.beginPath();
        ctx.ellipse(ex, ey, e.r, e.r * 0.45 * blink, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#09090b';
        ctx.beginPath();
        ctx.ellipse(ex, ey, e.r * 0.22, e.r * 0.42 * blink, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Suspended Sacrificial Iron Cages dangling over the Old God's Abyss
      for (const side of [-1, 1]) {
        const kx = cx + side * (viewportW * 0.32);
        const sway = Math.sin(time * 1.3 + side) * 9;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.48)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(kx, 0);
        ctx.lineTo(kx + sway, viewportH * 0.34);
        ctx.stroke();
        ctx.fillStyle = 'rgba(10, 10, 14, 0.85)';
        ctx.fillRect(kx + sway - 22, viewportH * 0.34, 44, 58);
        ctx.strokeRect(kx + sway - 22, viewportH * 0.34, 44, 58);
      }

      // Slow-rising crimson ritual ash & eldritch spores
      for (let i = 0; i < 24; i++) {
        const cycle = (time * 0.22 + i * 0.13) % 1;
        const ex = ((i * 73 + Math.sin(time * 1.4 + i) * 32) % viewportW + viewportW) % viewportW;
        const ey = viewportH * (1 - cycle * 0.92);
        ctx.fillStyle = i % 4 === 0 ? `rgba(74, 222, 128, ${(1 - cycle) * 0.55})` : `rgba(220, 38, 38, ${(1 - cycle) * 0.72})`;
        ctx.fillRect(ex, ey, 3, 3);
      }
    }
    ctx.restore();
    return;
  }

  // =========================================================================
  // NOCTURNE CASTLE PARALLAX (5 Completely Distinct Architectural Wings!)
  // =========================================================================
  if (rn === 1) {
    // ROOM 1: Outer Courtyard — Starry Open Sky, Drifting Moonlight Clouds & Distant Castle Keep
    ctx.fillStyle = 'rgba(226, 232, 240, 0.55)';
    for (let i = 0; i < 32; i++) {
      const sx = (i * 89 + 41) % viewportW;
      const sy = (i * 53 + 17) % (viewportH * 0.42);
      const twinkle = 0.45 + Math.sin(time * 2.5 + i) * 0.4;
      ctx.globalAlpha = twinkle;
      ctx.fillRect(sx, sy, i % 3 === 0 ? 2.5 : 1.5, i % 3 === 0 ? 2.5 : 1.5);
    }
    ctx.globalAlpha = 1;

    // Slow drifting mist clouds across the moon
    const cloudShift = (time * 8 - camX * 0.04) % (viewportW + 300);
    ctx.fillStyle = 'rgba(148, 163, 184, 0.08)';
    for (let c = 0; c < 4; c++) {
      const cx = ((cloudShift + c * 310) % (viewportW + 300)) - 150;
      const cy = viewportH * (0.16 + (c % 2) * 0.12);
      ctx.beginPath();
      ctx.ellipse(cx, cy, 130, 26, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant silhouette of Nocturne Castle spires across the courtyard valley
    const offset = -(camX * 0.12) % 460;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = offset - 460; x < viewportW + 460; x += 460) {
      ctx.fillRect(x + 60, viewportH * 0.44, 70, viewportH * 0.56);
      ctx.beginPath();
      ctx.moveTo(x + 52, viewportH * 0.44);
      ctx.lineTo(x + 95, viewportH * 0.24);
      ctx.lineTo(x + 138, viewportH * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(x + 130, viewportH * 0.62, 330, viewportH * 0.38);
      for (let m = 0; m < 7; m++) {
        ctx.fillRect(x + 140 + m * 44, viewportH * 0.59, 20, 18);
      }
      // Glowing warm gothic tower lancet windows in distant silhouette
      ctx.fillStyle = 'rgba(251, 191, 36, 0.24)';
      ctx.fillRect(x + 88, viewportH * 0.49, 14, 28);
      ctx.fillStyle = theme.parallaxColor;
    }
    // Distant moonlit bat flock fluttering across the courtyard sky
    ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.lineWidth = 2;
    for (let b = 0; b < 6; b++) {
      const bx = (((time * (28 + b * 5) + b * 230) - camX * 0.06) % (viewportW + 160) + (viewportW + 160)) % (viewportW + 160) - 80;
      const by = viewportH * (0.14 + (b % 3) * 0.09) + Math.sin(time * 3.2 + b) * 14;
      const wing = Math.sin(time * 12 + b * 1.9) * 5;
      ctx.beginPath();
      ctx.moveTo(bx - 8, by - wing);
      ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 4, bx + 8, by - wing);
      ctx.stroke();
    }
  } else if (rn === 2) {
    // ROOM 2: Clockwork Belfry — GIANT SLOWLY ROTATING BRASS GEARS + ROMAN CLOCK DIAL OCULUS!
    const gearShift = -(camX * 0.16) % 440;
    for (let x = gearShift - 440; x < viewportW + 440; x += 440) {
      drawClockworkGear(ctx, x + 120, viewportH * 0.36, 98, 12, time * 0.28, 'rgba(120, 82, 36, 0.34)');
      drawClockworkGear(ctx, x + 285, viewportH * 0.58, 66, 9, -time * 0.42, 'rgba(180, 118, 42, 0.28)');
      drawClockworkGear(ctx, x + 375, viewportH * 0.26, 52, 8, time * 0.55, 'rgba(146, 95, 38, 0.26)');
      // Illuminated giant belfry clock-face dial with ticking hands
      const dcx = x + 220;
      const dcy = viewportH * 0.32;
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(dcx, dcy, 62, 0, Math.PI * 2);
      ctx.stroke();
      for (let hTick = 0; hTick < 12; hTick++) {
        const a = (hTick * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(dcx + Math.cos(a) * 50, dcy + Math.sin(a) * 50);
        ctx.lineTo(dcx + Math.cos(a) * 60, dcy + Math.sin(a) * 60);
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.moveTo(dcx, dcy);
      ctx.lineTo(dcx + Math.cos(time * 0.25) * 44, dcy + Math.sin(time * 0.25) * 44);
      ctx.moveTo(dcx, dcy);
      ctx.lineTo(dcx + Math.cos(time * 0.04) * 30, dcy + Math.sin(time * 0.04) * 30);
      ctx.stroke();
    }
    // Warm amber diagonal tower light beams
    ctx.fillStyle = 'rgba(245, 158, 11, 0.06)';
    for (let b = 0; b < 3; b++) {
      const bx = viewportW * (0.2 + b * 0.32);
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.lineTo(bx + 90, 0);
      ctx.lineTo(bx - 60, viewportH);
      ctx.lineTo(bx - 160, viewportH);
      ctx.closePath();
      ctx.fill();
    }
  } else if (rn === 3) {
    // ROOM 3: Hanging Nave — Stained-Glass Rose Medallions, Tracery Spokes & Slanted Sapphire/Violet Light Shafts!
    const navShift = -(camX * 0.14) % 360;
    for (let x = navShift - 360; x < viewportW + 360; x += 360) {
      const rx = x + 180;
      const ry = viewportH * 0.34;
      // Glowing stained-glass rose window
      const roseGlow = ctx.createRadialGradient(rx, ry, 10, rx, ry, 92);
      roseGlow.addColorStop(0, 'rgba(192, 132, 252, 0.38)');
      roseGlow.addColorStop(0.55, 'rgba(96, 165, 250, 0.22)');
      roseGlow.addColorStop(1, 'rgba(96, 165, 250, 0)');
      ctx.fillStyle = roseGlow;
      ctx.beginPath();
      ctx.arc(rx, ry, 92, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = 'rgba(167, 139, 250, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(rx, ry, 54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.lineWidth = 1.5;
      for (let sp = 0; sp < 8; sp++) {
        const sa = (sp * Math.PI) / 4;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + Math.cos(sa) * 54, ry + Math.sin(sa) * 54);
        ctx.stroke();
      }

      // Slanted cathedral light beam
      ctx.fillStyle = 'rgba(167, 139, 250, 0.075)';
      ctx.beginPath();
      ctx.moveTo(rx - 36, ry + 10);
      ctx.lineTo(rx + 36, ry + 10);
      ctx.lineTo(rx - 90, viewportH);
      ctx.lineTo(rx - 190, viewportH);
      ctx.closePath();
      ctx.fill();
    }
  } else if (rn === 4) {
    // ROOM 4: Crimson Sanctum — Blood-Red Catacomb Vaults, Pointed Blood Lancets & Rising Scarlet Embers
    const shift = -(camX * 0.14) % 300;
    ctx.fillStyle = theme.parallaxColor;
    for (let x = shift - 300; x < viewportW + 300; x += 300) {
      ctx.fillRect(x, viewportH * 0.18, 44, viewportH * 0.82);
      const glow = ctx.createRadialGradient(x + 170, viewportH * 0.65, 8, x + 170, viewportH * 0.65, 112);
      glow.addColorStop(0, 'rgba(225, 29, 72, 0.30)');
      glow.addColorStop(1, 'rgba(225, 29, 72, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x + 170, viewportH * 0.65, 112, 0, Math.PI * 2);
      ctx.fill();
      // Distant gothic pointed blood-glass arch
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.24)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + 140, viewportH * 0.78);
      ctx.lineTo(x + 140, viewportH * 0.42);
      ctx.quadraticCurveTo(x + 170, viewportH * 0.28, x + 200, viewportH * 0.42);
      ctx.lineTo(x + 200, viewportH * 0.78);
      ctx.stroke();
      ctx.fillStyle = theme.parallaxColor;
    }
    for (let i = 0; i < 20; i++) {
      const cycle = (time * 0.22 + i * 0.17) % 1;
      const ex = ((i * 83 + Math.sin(time * 1.4 + i) * 24) % viewportW + viewportW) % viewportW;
      const ey = viewportH * (1 - cycle * 0.9);
      ctx.fillStyle = `rgba(251, 113, 133, ${(1 - cycle) * 0.68})`;
      ctx.fillRect(ex, ey, 3, 3);
    }
  } else {
    // ROOM 5: Throne of Nocturne — Colossal Blood-Moon Rose Oculus + Towering Cathedral Pipe Organ!
    const cx = viewportW * 0.5;
    const cy = viewportH * 0.3;
    // Flanking gilded gothic cathedral pipe-organ silhouettes
    for (const side of [-1, 1] as const) {
      for (let pIdx = 0; pIdx < 7; pIdx++) {
        const px = cx + side * (165 + pIdx * 24);
        const ph = 180 + Math.abs(3 - pIdx) * 32;
        ctx.fillStyle = 'rgba(72, 18, 32, 0.65)';
        ctx.fillRect(px - 7, viewportH * 0.74 - ph, 14, ph);
        ctx.fillStyle = 'rgba(229, 169, 60, 0.38)';
        ctx.fillRect(px - 7, viewportH * 0.74 - ph, 14, 5);
      }
    }
    // Dramatic crimson eclipse aura behind the rose oculus
    const oculusGlow = ctx.createRadialGradient(cx, cy, 18, cx, cy, 165);
    oculusGlow.addColorStop(0, 'rgba(255, 59, 92, 0.34)');
    oculusGlow.addColorStop(0.65, 'rgba(153, 27, 46, 0.16)');
    oculusGlow.addColorStop(1, 'rgba(153, 27, 46, 0)');
    ctx.fillStyle = oculusGlow;
    ctx.beginPath();
    ctx.arc(cx, cy, 165, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 77, 109, 0.44)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 116, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 2;
    for (let a = 0; a < 12; a++) {
      const ang = (a * Math.PI) / 6 + time * 0.04;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * 116, cy + Math.sin(ang) * 116);
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const cycle = (time * 0.25 + i * 0.19) % 1;
      const ex = ((i * 91 + Math.sin(time * 1.6 + i) * 28) % viewportW + viewportW) % viewportW;
      const ey = viewportH * (1 - cycle * 0.92);
      ctx.fillStyle = `rgba(255, 92, 122, ${(1 - cycle) * 0.65})`;
      ctx.fillRect(ex, ey, 3, 3);
    }
  }

  ctx.restore();
}

function drawClockworkGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  teeth: number,
  angle: number,
  color: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(angle);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;

  // Outer toothed rim
  ctx.lineWidth = Math.max(8, radius * 0.16);
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.84, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < teeth; i++) {
    const a = (i * Math.PI * 2) / teeth;
    ctx.save();
    ctx.rotate(a);
    ctx.fillRect(radius * 0.86, -radius * 0.09, radius * 0.18, radius * 0.18);
    ctx.restore();
  }

  // Inner spokes & hub
  ctx.lineWidth = Math.max(4, radius * 0.08);
  for (let s = 0; s < 4; s++) {
    const a = (s * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * radius * 0.8, Math.sin(a) * radius * 0.8);
    ctx.lineTo(-Math.cos(a) * radius * 0.8, -Math.sin(a) * radius * 0.8);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// ============================================================================
// DISTINCT WORLD-SPACE ARCHITECTURE PER ROOM
// ============================================================================
function drawRoomArchitecture(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number,
  frostStyle: 'moonlit_gothic' | 'crimson_eclipse' | 'astral_cathedral' = 'moonlit_gothic'
): void {
  const { worldWidth: worldW, worldHeight: worldH, floorY, theme, roomNumber: rn } = stage;
  const env = stage.environment ?? 'castle';
  const isGoblin = env === 'goblin_camp';

  ctx.save();

  // Subterranean Secret Cavern Backdrop whenever room has an Underground Secret Passage!
  if (worldH > floorY + 110) {
    const ugGrad = ctx.createLinearGradient(0, floorY, 0, worldH);
    ugGrad.addColorStop(0, '#090b12');
    ugGrad.addColorStop(0.5, '#111626');
    ugGrad.addColorStop(1, '#070910');
    ctx.fillStyle = ugGrad;
    ctx.fillRect(0, floorY, worldW, worldH - floorY);
    // Vaulted underground stone arches & glowing crystal veins
    for (let ux = 160; ux < worldW - 120; ux += 240) {
      ctx.strokeStyle = 'rgba(71, 85, 105, 0.35)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(ux, floorY + 120, 92, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
      ctx.beginPath();
      ctx.arc(ux, floorY + 75, 16, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (env === 'mushroom') {
    // The Mushroom Kingdom: Giant Bioluminescent Fungal Stalks, Glowing Spotted Caps & Shelf Fungi!
    for (let x = 110; x < worldW; x += 260) {
      const capH = 220 + ((x * 37) % 160);
      // Curved striated fungal stalk
      ctx.fillStyle = 'rgba(38, 33, 68, 0.78)';
      ctx.fillRect(x - 16, floorY - capH, 32, capH);
      ctx.fillStyle = 'rgba(226, 232, 240, 0.12)';
      ctx.fillRect(x - 8, floorY - capH, 6, capH);
      // Glowing gill underside
      ctx.fillStyle = 'rgba(52, 211, 153, 0.25)';
      ctx.beginPath();
      ctx.ellipse(x, floorY - capH + 4, 86, 14, 0, 0, Math.PI);
      ctx.fill();
      // Giant purple/magenta umbrella cap
      ctx.fillStyle = 'rgba(109, 40, 217, 0.65)';
      ctx.beginPath();
      ctx.ellipse(x, floorY - capH, 96, 46, 0, Math.PI, 0);
      ctx.fill();
      // Glowing bioluminescent spots
      ctx.fillStyle = 'rgba(52, 211, 153, 0.55)';
      ctx.beginPath();
      ctx.arc(x - 34, floorY - capH - 18, 9, 0, Math.PI * 2);
      ctx.arc(x + 22, floorY - capH - 25, 11, 0, Math.PI * 2);
      ctx.arc(x + 54, floorY - capH - 12, 7, 0, Math.PI * 2);
      ctx.fill();
      // Small side shelf-fungi on stalk
      ctx.fillStyle = 'rgba(192, 132, 252, 0.5)';
      ctx.beginPath();
      ctx.ellipse(x + 20, floorY - capH * 0.45, 22, 8, 0, Math.PI, 0);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'sand') {
    // Sun-Scorched Desert Midground: Open Dunes & War-Camps (Stages 1-2) -> Sun-Mirror Sandstone Fortress (Stages 3-4) -> Blazing Zenith Solar Amphitheater (Stage 5)!
    const sandStage = Math.max(1, Math.min(5, rn || 1));
    const isOpenDesert = sandStage <= 2;
    const isZenithClimax = sandStage === 5;

    if (isZenithClimax) {
      // STAGE 5 CLIMAX: OPEN-AIR SOLAR ZENITH AMPHITHEATER — Converging Golden Sun-Mirrors, Monumental Jackal-Sphinx Pillars & Scorching Heat Shimmer!
      const centerX = worldW * 0.5;

      // Blinding converged solar beam pouring straight down from the Zenith Sun onto the Sovereign's Throne!
      const beamPulse = 0.16 + Math.sin(time * 3.4) * 0.04;
      const zenithBeam = ctx.createLinearGradient(centerX, 0, centerX, floorY);
      zenithBeam.addColorStop(0, `rgba(255, 255, 240, ${beamPulse * 2.1})`);
      zenithBeam.addColorStop(0.55, `rgba(254, 240, 138, ${beamPulse * 1.4})`);
      zenithBeam.addColorStop(1, `rgba(251, 191, 36, ${beamPulse * 0.9})`);
      ctx.fillStyle = zenithBeam;
      ctx.beginPath();
      ctx.moveTo(centerX - 180, 0);
      ctx.lineTo(centerX + 180, 0);
      ctx.lineTo(centerX + 460, floorY);
      ctx.lineTo(centerX - 460, floorY);
      ctx.closePath();
      ctx.fill();

      // Flanking angled Golden Sun-Mirror Focusing Obelisks beaming reflected sunlight toward the throne center!
      const mirrorXs = [360, 740, worldW - 740, worldW - 360];
      for (const mx of mirrorXs) {
        const towardCenter = mx < centerX ? 1 : -1;
        // Tall carved gilded obelisk pedestal
        ctx.fillStyle = 'rgba(120, 53, 15, 0.78)';
        ctx.beginPath();
        ctx.moveTo(mx - 28, floorY);
        ctx.lineTo(mx - 16, 260);
        ctx.lineTo(mx + 16, 260);
        ctx.lineTo(mx + 28, floorY);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.65)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Huge angled bronze-and-gold parabolic Sun-Mirror disc atop the obelisk!
        const my = 248;
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(towardCenter * 0.42);
        ctx.fillStyle = '#fde047';
        ctx.beginPath();
        ctx.ellipse(0, 0, 14, 46, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.ellipse(towardCenter * 3, 0, 6, 34, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Reflected beam of blistering white-gold light slicing diagonally to the arena center!
        const refGrad = ctx.createLinearGradient(mx, my, centerX, floorY - 120);
        refGrad.addColorStop(0, 'rgba(255, 255, 240, 0.34)');
        refGrad.addColorStop(0.6, 'rgba(254, 240, 138, 0.14)');
        refGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = refGrad;
        ctx.beginPath();
        ctx.moveTo(mx, my - 22);
        ctx.lineTo(mx, my + 22);
        ctx.lineTo(centerX, floorY - 20);
        ctx.lineTo(centerX, floorY - 190);
        ctx.closePath();
        ctx.fill();
      }

      // Colossal Sun-Disc Monument behind Pharaoh-Khan Sethra's Sovereign Dais
      ctx.save();
      ctx.translate(centerX, floorY - 245);
      ctx.rotate(time * 0.14);
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.48)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(0, 0, 185, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.32)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 140, 0, Math.PI * 2);
      ctx.stroke();
      for (let r = 0; r < 12; r++) {
        const a = (r * Math.PI * 2) / 12;
        ctx.fillStyle = 'rgba(254, 240, 138, 0.36)';
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * 228, Math.sin(a) * 228);
        ctx.lineTo(Math.cos(a + 0.09) * 185, Math.sin(a + 0.09) * 185);
        ctx.lineTo(Math.cos(a - 0.09) * 185, Math.sin(a - 0.09) * 185);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();

      // Monumental Golden Jackal-Guardian Statues flanking the Sovereign Throne
      for (const sx of [centerX - 310, centerX + 310]) {
        ctx.fillStyle = 'rgba(92, 38, 12, 0.72)';
        ctx.fillRect(sx - 34, floorY - 210, 68, 210);
        // Jackal ears silhouette
        ctx.beginPath();
        ctx.moveTo(sx - 24, floorY - 210);
        ctx.lineTo(sx - 18, floorY - 285);
        ctx.lineTo(sx - 4, floorY - 210);
        ctx.moveTo(sx + 4, floorY - 210);
        ctx.lineTo(sx + 18, floorY - 285);
        ctx.lineTo(sx + 24, floorY - 210);
        ctx.closePath();
        ctx.fill();
        // Glowing solar eyes
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(sx - 12, floorY - 196, 7, 4);
        ctx.fillRect(sx + 5, floorY - 196, 7, 4);
      }

      // Shimmering ground-level solar heat-glow rising off the scorching arena floor
      const floorGlow = ctx.createLinearGradient(0, floorY - 110, 0, floorY);
      floorGlow.addColorStop(0, 'rgba(254, 240, 138, 0)');
      floorGlow.addColorStop(1, 'rgba(253, 224, 71, 0.24)');
      ctx.fillStyle = floorGlow;
      ctx.fillRect(0, floorY - 110, worldW, 110);
    } else if (isOpenDesert) {
      // OPEN DUNE SEA & BANDIT OASIS: Wide scorching sky, Sand-People war-banners, oasis palms & blisteringly bright sunbeams!
      for (let x = 140; x < worldW; x += 390) {
        const idx = Math.floor(x / 390);
        // Sun-drenched drifted sand dune banking along the caravan road
        ctx.fillStyle = 'rgba(217, 132, 48, 0.42)';
        ctx.beginPath();
        ctx.moveTo(x - 125, floorY);
        ctx.quadraticCurveTo(x + 30, floorY - 72, x + 200, floorY);
        ctx.closePath();
        ctx.fill();

        if (idx % 3 === 0) {
          // Swaying Desert Oasis Date-Palm Silhouette
          const sway = Math.sin(time * 2.1 + idx) * 8;
          ctx.strokeStyle = 'rgba(120, 63, 24, 0.76)';
          ctx.lineWidth = 11;
          ctx.beginPath();
          ctx.moveTo(x, floorY);
          ctx.quadraticCurveTo(x - 16, floorY - 120, x + 14 + sway, floorY - 235);
          ctx.stroke();
          const px = x + 14 + sway;
          const py = floorY - 235;
          ctx.strokeStyle = 'rgba(77, 114, 42, 0.72)';
          ctx.lineWidth = 5;
          for (let f = -3; f <= 3; f++) {
            const ang = f * 0.42;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.quadraticCurveTo(
              px + Math.sin(ang) * 44,
              py - 28 + Math.abs(f) * 5,
              px + Math.sin(ang) * 76 + sway * 0.4,
              py + 14 + Math.abs(f) * 9
            );
            ctx.stroke();
          }
        } else if (idx % 3 === 1) {
          // Crimson & Gold Sand-People War Pavilion + Tall Sun-Crescent War Standard
          const flutter = Math.sin(time * 3.8 + idx * 1.7) * 8;
          ctx.fillStyle = 'rgba(153, 27, 27, 0.62)';
          ctx.beginPath();
          ctx.moveTo(x - 72, floorY);
          ctx.lineTo(x - 54, floorY - 114);
          ctx.lineTo(x + 10, floorY - 150);
          ctx.lineTo(x + 78, floorY - 108);
          ctx.lineTo(x + 92, floorY);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
          ctx.lineWidth = 2.8;
          ctx.beginPath();
          ctx.moveTo(x - 54, floorY - 114);
          ctx.lineTo(x + 10, floorY - 150);
          ctx.lineTo(x + 78, floorY - 108);
          ctx.stroke();
          // Tall bronze spear-pole with sun-crest & whipping crimson pennant
          ctx.fillStyle = 'rgba(250, 204, 21, 0.85)';
          ctx.beginPath();
          ctx.moveTo(x + 10, floorY - 150);
          ctx.lineTo(x + 10, floorY - 196);
          ctx.lineTo(x + 58 + flutter, floorY - 180);
          ctx.lineTo(x + 10, floorY - 166);
          ctx.closePath();
          ctx.fill();
        } else {
          // Leaning Ancient Sun-Carved Sandstone Obelisk with gleaming gold pyramidion tip
          ctx.save();
          ctx.translate(x + 15, floorY);
          ctx.rotate(-0.1);
          ctx.fillStyle = 'rgba(161, 88, 28, 0.68)';
          ctx.beginPath();
          ctx.moveTo(-24, 0);
          ctx.lineTo(-15, -198);
          ctx.lineTo(0, -228);
          ctx.lineTo(15, -198);
          ctx.lineTo(24, 0);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = 'rgba(254, 240, 138, 0.75)';
          ctx.beginPath();
          ctx.moveTo(-15, -198);
          ctx.lineTo(0, -228);
          ctx.lineTo(15, -198);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = 'rgba(254, 240, 138, 0.42)';
          for (let gy = -40; gy > -182; gy -= 28) {
            ctx.fillRect(-8, gy, 16, 3.5);
          }
          ctx.restore();
        }

        // Scorching diagonal sunbeam slicing across the hot dunes!
        ctx.fillStyle = 'rgba(255, 251, 235, 0.11)';
        ctx.beginPath();
        ctx.moveTo(x + 60, 0);
        ctx.lineTo(x + 220, 0);
        ctx.lineTo(x + 55, floorY);
        ctx.lineTo(x - 105, floorY);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      // SANDSTONE FORTRESS RAMPARTS & SUNSET OBELISK AVENUE (Stages 3-4)
      const isSunset = sandStage === 4;
      for (let x = 120; x < worldW; x += 310) {
        // Sculpted desert sand drift mound banked along base
        ctx.fillStyle = isSunset ? 'rgba(154, 52, 18, 0.48)' : 'rgba(194, 114, 38, 0.48)';
        ctx.beginPath();
        ctx.moveTo(x - 85, floorY);
        ctx.quadraticCurveTo(x + 22, floorY - 62, x + 145, floorY);
        ctx.closePath();
        ctx.fill();

        // Tapered sandstone fortress column with lotus capital & gilded solar-mirror sconce
        ctx.fillStyle = isSunset ? 'rgba(116, 42, 18, 0.72)' : 'rgba(146, 76, 24, 0.68)';
        ctx.beginPath();
        ctx.moveTo(x - 6, floorY);
        ctx.lineTo(x + 4, 195);
        ctx.lineTo(x + 44, 195);
        ctx.lineTo(x + 54, floorY);
        ctx.closePath();
        ctx.fill();
        // Flared lotus capital & gilded solar collar
        ctx.fillStyle = isSunset ? 'rgba(234, 88, 12, 0.80)' : 'rgba(217, 119, 6, 0.84)';
        ctx.beginPath();
        ctx.moveTo(x - 12, 170);
        ctx.lineTo(x + 58, 170);
        ctx.lineTo(x + 46, 202);
        ctx.lineTo(x + 2, 202);
        ctx.closePath();
        ctx.fill();
        // Blazing Solar Disc Emblem atop every column capital!
        const discPulse = 0.65 + Math.sin(time * 3.2 + x * 0.01) * 0.25;
        ctx.fillStyle = `rgba(254, 240, 138, ${discPulse})`;
        ctx.beginPath();
        ctx.arc(x + 24, 152, 14, 0, Math.PI * 2);
        ctx.fill();

        // Carved hieroglyphic gold bars down column
        ctx.fillStyle = 'rgba(254, 240, 138, 0.42)';
        for (let gy = 230; gy < floorY - 50; gy += 40) {
          ctx.fillRect(x + 11, gy, 26, 4);
          ctx.fillRect(x + 16, gy + 9, 16, 3);
        }

        // Fluttering crimson & gold Sand-People Fortress Banner between columns
        const bx = x + 160;
        const flutter = Math.sin(time * 3.4 + x * 0.015) * 10;
        ctx.fillStyle = 'rgba(185, 28, 28, 0.64)';
        ctx.beginPath();
        ctx.moveTo(bx - 18, 242);
        ctx.lineTo(bx + 18, 242);
        ctx.lineTo(bx + 18 + flutter, 434);
        ctx.lineTo(bx + flutter, 466);
        ctx.lineTo(bx - 18 + flutter, 434);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.78)';
        ctx.lineWidth = 2.4;
        ctx.stroke();
        // Golden sun-sigil stitched on banner
        ctx.fillStyle = 'rgba(254, 240, 138, 0.72)';
        ctx.beginPath();
        ctx.arc(bx + flutter * 0.35, 325, 8, 0, Math.PI * 2);
        ctx.fill();

        // Strong diagonal scorching desert sunbeams!
        ctx.fillStyle = isSunset ? 'rgba(253, 186, 116, 0.125)' : 'rgba(255, 251, 235, 0.13)';
        ctx.beginPath();
        ctx.moveTo(x + 75, 0);
        ctx.lineTo(x + 215, 0);
        ctx.lineTo(x + 75, floorY);
        ctx.lineTo(x - 65, floorY);
        ctx.closePath();
        ctx.fill();
      }
    }
    ctx.restore();
    return;
  }

  if (env === 'alien') {
    // Alien Ship: Angled Starship Bulkhead Ribs, Deep Space Viewports & Pulsing Cyan Plasma Conduits
    for (let x = 100; x < worldW; x += 270) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
      ctx.fillRect(x, 130, 38, floorY - 130);
      const pulse = 0.45 + Math.sin(time * 3.2 + x * 0.02) * 0.25;
      ctx.fillStyle = `rgba(34, 211, 238, ${pulse})`;
      ctx.fillRect(x + 16, 145, 6, floorY - 145);
      // Angled mechanical bulkhead struts
      ctx.strokeStyle = 'rgba(51, 65, 85, 0.8)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x + 38, 195);
      ctx.lineTo(x + 84, 148);
      ctx.moveTo(x, 195);
      ctx.lineTo(x - 46, 148);
      ctx.stroke();

      // Panoramic hexagonal starfield viewport
      ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.52)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(x + 84, 210);
      ctx.lineTo(x + 196, 210);
      ctx.lineTo(x + 214, 265);
      ctx.lineTo(x + 196, 320);
      ctx.lineTo(x + 84, 320);
      ctx.lineTo(x + 66, 265);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Twinkling stars inside viewport
      ctx.fillStyle = '#e0f2fe';
      ctx.fillRect(x + 102, 240, 2, 2);
      ctx.fillRect(x + 160, 264, 3, 3);
      ctx.fillRect(x + 132, 294, 2, 2);
      ctx.fillStyle = '#e879f9';
      ctx.fillRect(x + 178, 236, 2, 2);
    }
    ctx.fillStyle = '#090f1d';
    ctx.fillRect(0, 0, worldW, 148);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(0, 145, worldW, 5);
    ctx.restore();
    return;
  }

  if (env === 'dwarven_mines') {
    // ── STAGE 1 EXTERIOR: OPEN MOUNTAIN TRAIL, ALPINE PINES, WOODEN WAYPOSTS & MASSIVE CARVED MOUNTAIN MINE-GATE! ──
    if (stage.khazExterior) {
      const gateX = worldW - 860;
      // Open-air alpine pine clusters & dwarven timber mileposts along the outdoor mountain approach
      for (let x = 140; x < gateX - 100; x += 340) {
        // Tall dark-emerald alpine pine silhouettes behind the mountain trail
        ctx.fillStyle = 'rgba(17, 34, 42, 0.82)';
        const baseY = floorY + 20;
        const treeH = 260 + ((x * 7) % 120);
        for (let tier = 0; tier < 3; tier++) {
          const ty = baseY - treeH + tier * 68;
          const tw = 38 + tier * 24;
          ctx.beginPath();
          ctx.moveTo(x, ty);
          ctx.lineTo(x + tw, ty + 110);
          ctx.lineTo(x - tw, ty + 110);
          ctx.closePath();
          ctx.fill();
        }
        // Dwarven wooden trail waypost with warm swaying amber lantern
        const wx = x + 150;
        ctx.fillStyle = '#47301e';
        ctx.fillRect(wx, floorY - 220, 14, 220);
        ctx.fillRect(wx - 8, floorY - 210, 52, 10);
        const lx = wx + 36 + Math.sin(time * 1.8 + x) * 3;
        const ly = floorY - 182;
        const lg = ctx.createRadialGradient(lx, ly, 2, lx, ly, 42);
        lg.addColorStop(0, 'rgba(251, 191, 36, 0.52)');
        lg.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly, 42, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fde68a';
        ctx.fillRect(lx - 4, ly - 5, 8, 10);
      }

      // ── COLOSSAL CARVED MOUNTAIN FACE & KHAZ-VAELOR MINE ENTRANCE GATEHOUSE (Right Edge) ──
      // Towering jagged mountainside rock cliff rising to the top of the viewport
      ctx.fillStyle = '#232836';
      ctx.beginPath();
      ctx.moveTo(gateX - 140, floorY + 240);
      ctx.lineTo(gateX - 60, 260);
      ctx.lineTo(gateX + 40, 0);
      ctx.lineTo(worldW, 0);
      ctx.lineTo(worldW, floorY + 240);
      ctx.closePath();
      ctx.fill();
      // Snow-lined cliff ridge edge
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(gateX - 138, floorY + 120);
      ctx.lineTo(gateX - 60, 260);
      ctx.lineTo(gateX + 40, 0);
      ctx.stroke();

      // Monumental Carved Dwarven Stone Portal Arch cut into the mountain cliff
      const archX = gateX + 90;
      const archW = worldW - archX - 20;
      ctx.fillStyle = '#14111d';
      ctx.fillRect(archX + 48, 340, archW - 96, floorY - 340);
      // Giant beveled dwarven portal jambs & gilded keystone lintel
      ctx.fillStyle = '#3c3534';
      ctx.fillRect(archX, 240, 62, floorY - 240);
      ctx.fillRect(archX + archW - 62, 240, 62, floorY - 240);
      ctx.fillRect(archX - 24, 210, archW + 48, 86);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 3.5;
      ctx.strokeRect(archX - 18, 218, archW + 36, 70);
      // Carved golden dwarven diamond runes across the Great Gate lintel
      ctx.fillStyle = '#fbbf24';
      for (let rx = archX + 36; rx < archX + archW - 36; rx += 64) {
        ctx.beginPath();
        ctx.moveTo(rx, 236);
        ctx.lineTo(rx + 12, 253);
        ctx.lineTo(rx, 270);
        ctx.lineTo(rx - 12, 253);
        ctx.closePath();
        ctx.fill();
      }
      // Faint eerie violet draft seeping outward from deep inside the mine mouth!
      const draftPulse = 0.14 + Math.sin(time * 2.2) * 0.05;
      const draftGrad = ctx.createLinearGradient(archX + 60, 0, worldW, 0);
      draftGrad.addColorStop(0, 'rgba(168, 85, 247, 0)');
      draftGrad.addColorStop(1, `rgba(168, 85, 247, ${draftPulse})`);
      ctx.fillStyle = draftGrad;
      ctx.fillRect(archX + 54, 310, archW - 90, floorY - 310);

      ctx.restore();
      return;
    }

    // KHAZ-VAELOR CORRUPTED MINES ARCHITECTURE: Evolving from warm dwarven drift (Depth 1) -> wet crystal shafts (Depth 2-3) -> ancient sealed vault (Depth 4-5)!
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
    const dIdx = depth - 1;
    const colColors = [
      'rgba(58, 46, 36, 0.85)',
      'rgba(40, 36, 54, 0.86)',
      'rgba(30, 24, 48, 0.88)',
      'rgba(22, 14, 38, 0.9)',
      'rgba(18, 9, 32, 0.92)',
    ];
    const trimColors = [
      'rgba(245, 158, 11, 0.58)',
      'rgba(217, 119, 6, 0.42)',
      'rgba(168, 85, 247, 0.44)',
      'rgba(217, 70, 239, 0.5)',
      'rgba(251, 191, 36, 0.56)',
    ];
    const ceilingColors = ['#211813', '#161322', '#100b1e', '#0a0514', '#07020e'];
    const ceilingLipColors = ['#785233', '#475569', '#581c87', '#7e22ce', '#a21caf'];

    for (let x = 110; x < worldW; x += 300) {
      // Heavy bevelled dwarven stone support columns
      ctx.fillStyle = colColors[dIdx];
      ctx.fillRect(x, 108, 32, floorY - 108);
      ctx.fillRect(x + 128, 108, 32, floorY - 108);

      // Damp vertical moisture streaks glistening on columns (Depths 2-4)
      if (depth >= 2 && depth <= 4) {
        ctx.fillStyle = 'rgba(148, 197, 232, 0.12)';
        ctx.fillRect(x + 6, 128, 5, floorY - 140);
        ctx.fillRect(x + 136, 140, 4, floorY - 150);
      }

      // Angular dwarven arch lintel with chevron trim
      ctx.fillStyle = colColors[dIdx];
      ctx.beginPath();
      ctx.moveTo(x - 10, 174);
      ctx.lineTo(x + 40, 112);
      ctx.lineTo(x + 120, 112);
      ctx.lineTo(x + 170, 174);
      ctx.lineTo(x + 148, 188);
      ctx.lineTo(x + 112, 142);
      ctx.lineTo(x + 48, 142);
      ctx.lineTo(x + 12, 188);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = trimColors[dIdx];
      ctx.lineWidth = 2;
      ctx.stroke();

      // Progressive amethyst crystal clusters erupting from column bases (tiny in Depth 1 -> huge jagged formations in Depth 5)
      const crystalScale = [0.32, 0.62, 0.96, 1.32, 1.65][dIdx];
      const glow = (0.28 + depth * 0.11) + Math.sin(time * 3 + x * 0.02) * 0.12;
      ctx.fillStyle = depth >= 4 ? `rgba(217, 70, 239, ${glow})` : `rgba(168, 85, 247, ${glow})`;
      ctx.beginPath();
      ctx.moveTo(x + 26, floorY);
      ctx.lineTo(x + 42, floorY - 52 * crystalScale);
      ctx.lineTo(x + 58, floorY);
      ctx.closePath();
      ctx.fill();
      if (depth >= 2) {
        ctx.fillStyle = `rgba(232, 121, 249, ${glow * 0.88})`;
        ctx.beginPath();
        ctx.moveTo(x + 46, floorY);
        ctx.lineTo(x + 64, floorY - 36 * crystalScale);
        ctx.lineTo(x + 74, floorY);
        ctx.closePath();
        ctx.fill();
      }
      if (depth >= 4) {
        ctx.fillStyle = `rgba(245, 208, 254, ${glow * 0.75})`;
        ctx.beginPath();
        ctx.moveTo(x + 10, floorY);
        ctx.lineTo(x + 22, floorY - 40 * crystalScale);
        ctx.lineTo(x + 32, floorY);
        ctx.closePath();
        ctx.fill();
      }

      // Hanging lantern / broken ancient sealing chain swaying from arch center
      const lx = x + 80 + Math.sin(time * 1.5 + x) * 4;
      const ly = 202;
      ctx.strokeStyle = depth >= 4 ? 'rgba(180, 140, 96, 0.55)' : 'rgba(148, 163, 184, 0.5)';
      ctx.lineWidth = depth >= 4 ? 2.4 : 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 80, 142);
      ctx.lineTo(lx, ly);
      ctx.stroke();

      if (depth >= 4 && ((x / 300) | 0) % 2 === 1) {
        // Hanging broken ancient containment chain links instead of every second lantern
        ctx.strokeStyle = 'rgba(168, 130, 100, 0.55)';
        ctx.lineWidth = 2;
        for (let cy = 148; cy < 252; cy += 14) {
          ctx.strokeRect(lx - 4, cy, 8, 10);
        }
      } else {
        const lampGlowRgb =
          depth === 1 ? '251, 191, 36'
          : depth === 2 ? '234, 155, 92'
          : depth === 3 ? '168, 85, 247'
          : '232, 121, 249';
        const lampCore =
          depth === 1 ? '#fde68a'
          : depth === 2 ? '#fed7aa'
          : depth === 3 ? '#d8b4fe'
          : '#f5d0fe';
        const lg = ctx.createRadialGradient(lx, ly + 8, 2, lx, ly + 8, depth === 1 ? 44 : 36);
        lg.addColorStop(0, `rgba(${lampGlowRgb}, ${depth === 1 ? 0.54 : 0.44})`);
        lg.addColorStop(1, `rgba(${lampGlowRgb}, 0)`);
        ctx.fillStyle = lg;
        ctx.beginPath();
        ctx.arc(lx, ly + 8, depth === 1 ? 44 : 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = lampCore;
        ctx.fillRect(lx - 4, ly + 3, 8, 10);
      }

      // Dripping condensation drops falling from ceiling stalactites (Depths 2-4)
      if (depth >= 2 && depth <= 4) {
        const dropSpeed = 160 + (x % 7) * 18;
        const dropY = 122 + ((time * dropSpeed + x * 1.9) % Math.max(120, floorY - 130));
        ctx.fillStyle = depth === 2 ? 'rgba(186, 230, 253, 0.5)' : 'rgba(216, 180, 254, 0.52)';
        ctx.fillRect(x + 215, dropY, 2.2, 10);
      }
    }

    // Low humid mist pool hovering right above the lowest floor in Depths 2-4
    if (depth >= 2 && depth <= 4) {
      const floorMist = ctx.createLinearGradient(0, floorY - 96, 0, floorY);
      const mistA = depth === 2 ? 0.14 : depth === 3 ? 0.24 : 0.22;
      const rgb = depth === 2 ? '130, 165, 200' : '150, 100, 220';
      floorMist.addColorStop(0, `rgba(${rgb}, 0)`);
      floorMist.addColorStop(1, `rgba(${rgb}, ${mistA})`);
      ctx.fillStyle = floorMist;
      ctx.fillRect(0, floorY - 96, worldW, 96);
    }

    // Rugged subterranean cavern ceiling (kept high at y=0..108 for descending shaft headroom)
    ctx.fillStyle = ceilingColors[dIdx];
    ctx.fillRect(0, 0, worldW, 108);
    // Jagged ceiling stalactite teeth
    ctx.beginPath();
    ctx.moveTo(0, 108);
    for (let sx = 0; sx < worldW; sx += 90) {
      const tooth = 14 + ((sx * 17) % 28);
      ctx.lineTo(sx + 45, 108 + tooth);
      ctx.lineTo(sx + 90, 108);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = ceilingLipColors[dIdx];
    ctx.fillRect(0, 104, worldW, 4);
    ctx.restore();
    return;
  }

  if (env === 'cyberpunk') {
    // NEO-TOKYO 2099 MIDGROUND ARCHITECTURE:
    // Stage 1: Neon Tenements & Fire-Escapes | Stages 2-3: Skyscraper Curtain-Wall Facades & Billboards
    // Stage 4: Kuro-Corp Robotics Foundry & Containment Pods | Stage 5: Executive Sky-Penthouse Glass Mullions
    const cybStage = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));

    if (cybStage === 1) {
      // STAGE 1: LOWER NEO-TOKYO TENEMENT FACADES, FIRE-ESCAPES & VERTICAL NEON SIGNAGE
      for (let x = 90; x < worldW; x += 380) {
        // Dark rain-soaked concrete apartment block rising into the night
        ctx.fillStyle = 'rgba(11, 16, 34, 0.72)';
        ctx.fillRect(x, 120, 240, floorY - 120);
        ctx.strokeStyle = 'rgba(51, 65, 85, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, 120, 240, floorY - 120);

        // Glowing apartment window rows
        for (let wy = 200; wy < floorY - 110; wy += 84) {
          for (let wx = x + 22; wx < x + 210; wx += 54) {
            const lit = ((wx + wy) % 108) !== 0;
            ctx.fillStyle = lit ? 'rgba(56, 189, 248, 0.22)' : 'rgba(236, 72, 153, 0.18)';
            ctx.fillRect(wx, wy, 32, 42);
          }
        }

        // Crisscrossing exterior steel fire-escape landings & diagonal stairs!
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.52)';
        ctx.lineWidth = 2.5;
        for (let fy = floorY - 110; fy > 210; fy -= 110) {
          ctx.beginPath();
          ctx.moveTo(x + 18, fy);
          ctx.lineTo(x + 122, fy);
          ctx.moveTo(x + 26, fy);
          ctx.lineTo(x + 114, fy - 110);
          ctx.stroke();
        }

        // Hanging vertical Neo-Tokyo neon signbox
        const isPink = ((x - 90) / 380) % 2 === 0;
        const pulse = 0.48 + Math.sin(time * 4.2 + x * 0.02) * 0.14;
        ctx.fillStyle = 'rgba(15, 23, 42, 0.9)';
        ctx.fillRect(x + 244, 240, 48, 172);
        ctx.strokeStyle = isPink ? `rgba(236, 72, 153, ${pulse + 0.25})` : `rgba(34, 211, 238, ${pulse + 0.25})`;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x + 244, 240, 48, 172);
        ctx.fillStyle = isPink ? `rgba(244, 114, 182, ${pulse + 0.2})` : `rgba(103, 232, 249, ${pulse + 0.2})`;
        for (let sy = 258; sy < 394; sy += 26) {
          ctx.fillRect(x + 254, sy, 28, 7);
          ctx.fillRect(x + 262, sy + 10, 14, 5);
        }

        // Street-level cyber-shop awning & rising steam vent
        ctx.fillStyle = isPink ? 'rgba(190, 24, 93, 0.38)' : 'rgba(14, 116, 144, 0.38)';
        ctx.fillRect(x + 10, floorY - 94, 180, 16);
        const steamH = 38 + Math.sin(time * 2.4 + x) * 14;
        ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
        ctx.beginPath();
        ctx.ellipse(x + 215, floorY - steamH * 0.5, 20, steamH, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
      return;
    }

    if (cybStage === 2 || cybStage === 3) {
      // STAGES 2-3: TOWERING SKYSCRAPER CURTAIN-WALL FACADES, HOLO-BILLBOARDS & CRANE MASTS
      const spacing = cybStage === 3 ? 420 : 480;
      for (let x = 110; x < worldW; x += spacing) {
        const bW = cybStage === 3 ? 290 : 260;
        const bTop = cybStage === 3 ? 40 : 140;
        // Glass skyscraper monolith backdrop
        ctx.fillStyle = 'rgba(9, 14, 30, 0.68)';
        ctx.fillRect(x, bTop, bW, floorY - bTop);
        // Steel curtain-wall mullions
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
        ctx.lineWidth = 1.5;
        for (let gx = x + 36; gx < x + bW; gx += 36) {
          ctx.beginPath();
          ctx.moveTo(gx, bTop);
          ctx.lineTo(gx, floorY);
          ctx.stroke();
        }
        for (let gy = bTop + 44; gy < floorY; gy += 44) {
          ctx.beginPath();
          ctx.moveTo(x, gy);
          ctx.lineTo(x + bW, gy);
          ctx.stroke();
        }
        // Bright corporate floor bands
        ctx.fillStyle = 'rgba(34, 211, 238, 0.13)';
        for (let fy = bTop + 56; fy < floorY - 60; fy += 132) {
          ctx.fillRect(x + 8, fy, bW - 16, 20);
        }
        // Neon skyscraper edge framing
        const isCyan = ((x - 110) / spacing) % 2 === 0;
        ctx.fillStyle = isCyan ? 'rgba(34, 211, 238, 0.48)' : 'rgba(236, 72, 153, 0.48)';
        ctx.fillRect(x, bTop, 4, floorY - bTop);
        ctx.fillRect(x + bW - 4, bTop, 4, floorY - bTop);

        // Giant cantilevered holographic billboard
        const holoPulse = 0.34 + Math.sin(time * 3.4 + x * 0.01) * 0.12;
        ctx.fillStyle = isCyan ? `rgba(236, 72, 153, ${holoPulse})` : `rgba(34, 211, 238, ${holoPulse})`;
        ctx.fillRect(x + bW + 12, bTop + 140, 106, 62);
        ctx.fillStyle = 'rgba(248, 250, 252, 0.62)';
        ctx.fillRect(x + bW + 24, bTop + 156, 66, 8);
        ctx.fillRect(x + bW + 24, bTop + 174, 48, 6);
        ctx.fillRect(x + bW + 24, bTop + 188, 76, 5);
      }
      ctx.restore();
      return;
    }

    if (cybStage === 4) {
      // STAGE 4: KURO-CORP ROBOTICS FOUNDRY · ENCLOSED CEILING, MECH CONTAINMENT PODS & CONDUITS
      ctx.fillStyle = '#070b17';
      ctx.fillRect(0, 0, worldW, 92);
      ctx.fillStyle = '#22d3ee';
      ctx.fillRect(0, 90, worldW, 3);

      for (let x = 140; x < worldW; x += 340) {
        // Heavy titanium foundry support stanchion
        ctx.fillStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.fillRect(x, 92, 26, floorY - 92);
        // Glowing cyan coolant pipe alongside stanchion
        ctx.fillStyle = 'rgba(34, 211, 238, 0.36)';
        ctx.fillRect(x + 28, 92, 6, floorY - 92);

        // Glass robot-assembly containment vat with dark mech silhouette inside!
        const vatY = floorY - 255;
        const glow = 0.22 + Math.sin(time * 2.5 + x * 0.02) * 0.08;
        ctx.fillStyle = `rgba(6, 182, 212, ${glow})`;
        ctx.fillRect(x + 76, vatY, 96, 185);
        ctx.strokeStyle = 'rgba(103, 232, 249, 0.45)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 76, vatY, 96, 185);
        // Vat top & bottom chrome caps
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x + 68, vatY - 14, 112, 16);
        ctx.fillRect(x + 68, vatY + 185, 112, 18);
        // Dormant robot silhouette inside vat
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fillRect(x + 106, vatY + 38, 36, 48);
        ctx.fillRect(x + 114, vatY + 18, 20, 18);
        ctx.fillRect(x + 96, vatY + 46, 10, 44);
        ctx.fillRect(x + 142, vatY + 46, 10, 44);
        ctx.fillRect(x + 108, vatY + 88, 12, 54);
        ctx.fillRect(x + 128, vatY + 88, 12, 54);
        // Red dormant optic dot
        ctx.fillStyle = 'rgba(244, 63, 94, 0.65)';
        ctx.fillRect(x + 120, vatY + 24, 8, 3);
      }
      ctx.restore();
      return;
    }

    // STAGE 5: SPIRE 2099 EXECUTIVE SKY-PENTHOUSE · PANORAMIC GLASS MULLIONS & GOLD-TRIMMED PILLARS
    // Overhead steel-and-glass penthouse skylight frame
    ctx.fillStyle = 'rgba(9, 13, 28, 0.9)';
    ctx.fillRect(0, 0, worldW, 74);
    ctx.fillStyle = '#facc15';
    ctx.fillRect(0, 72, worldW, 2.5);

    // Panoramic angled glass window grid behind the penthouse arena
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.16)';
    ctx.lineWidth = 2;
    for (let gx = 80; gx < worldW; gx += 160) {
      ctx.beginPath();
      ctx.moveTo(gx, 74);
      ctx.lineTo(gx, floorY);
      ctx.stroke();
    }
    for (let gy = 220; gy < floorY; gy += 150) {
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(worldW, gy);
      ctx.stroke();
    }

    // Sleek obsidian-and-gold executive structural pillars with crimson neon strips
    for (let x = 220; x < worldW; x += 420) {
      ctx.fillStyle = 'rgba(15, 23, 42, 0.86)';
      ctx.fillRect(x, 74, 34, floorY - 74);
      ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
      ctx.fillRect(x + 3, 74, 3, floorY - 74);
      ctx.fillRect(x + 28, 74, 3, floorY - 74);
      const pGlow = 0.42 + Math.sin(time * 3.6 + x * 0.02) * 0.2;
      ctx.fillStyle = `rgba(244, 63, 94, ${pGlow})`;
      ctx.fillRect(x + 14, 110, 6, floorY - 140);
    }
    ctx.restore();
    return;
  }

  if (env === 'pirate') {
    // Skulltide Cove & Armada: Towering Timber Ship Masts, Rigging Lines & Swaying Ship Lanterns!
    for (let x = 150; x < worldW; x += 360) {
      ctx.fillStyle = 'rgba(69, 26, 3, 0.78)';
      ctx.fillRect(x, 120, 26, floorY - 120);
      ctx.fillRect(x - 68, 250, 162, 14);
      // Rope rigging diagonals
      ctx.strokeStyle = 'rgba(217, 119, 6, 0.36)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 13, 180);
      ctx.lineTo(x - 85, floorY);
      ctx.moveTo(x + 13, 180);
      ctx.lineTo(x + 112, floorY);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'paradox') {
    // The Ghost Paradox: Floating Spectral Archways & Fractured Floating Columns!
    for (let x = 140; x < worldW; x += 330) {
      const floatY = Math.sin(time * 1.8 + x * 0.02) * 16;
      ctx.strokeStyle = 'rgba(129, 140, 248, 0.42)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, 220 + floatY, 92, 210);
      ctx.fillStyle = 'rgba(45, 212, 191, 0.14)';
      ctx.fillRect(x + 8, 228 + floatY, 76, 194);
    }
    ctx.restore();
    return;
  }

  if (env === 'mirror_cathedral') {
    // SHATTERED MIRROR CATHEDRAL ARCHITECTURE: Pointed Crystal Arches, Reflective Mirror Monoliths & Floor Sheen!
    for (let x = 110; x < worldW; x += 310) {
      // Towering reflective obsidian mirror monolith behind the hall
      ctx.fillStyle = 'rgba(26, 20, 52, 0.8)';
      ctx.fillRect(x, 150, 52, floorY - 150);
      ctx.strokeStyle = 'rgba(103, 232, 249, 0.34)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, 150, 52, floorY - 150);
      // Slanted mirror specular reflection band across monolith
      ctx.fillStyle = 'rgba(224, 242, 254, 0.12)';
      ctx.beginPath();
      ctx.moveTo(x + 4, 220);
      ctx.lineTo(x + 48, 172);
      ctx.lineTo(x + 48, 226);
      ctx.lineTo(x + 4, 274);
      ctx.closePath();
      ctx.fill();
      // Pointed gothic prism arch connecting pillars
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.28)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 52, 290);
      ctx.quadraticCurveTo(x + 155, 135, x + 310, 290);
      ctx.stroke();
      // Floating shattered crystal spire hanging from ceiling
      const bob = Math.sin(time * 2.1 + x * 0.02) * 8;
      ctx.fillStyle = 'rgba(244, 114, 182, 0.22)';
      ctx.strokeStyle = 'rgba(224, 242, 254, 0.4)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + 175, 165 + bob);
      ctx.lineTo(x + 190, 202 + bob);
      ctx.lineTo(x + 175, 242 + bob);
      ctx.lineTo(x + 160, 202 + bob);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    // Fractured cathedral vault ceiling border
    ctx.fillStyle = '#0d091f';
    ctx.fillRect(0, 0, worldW, 146);
    ctx.fillStyle = '#67e8f9';
    ctx.fillRect(0, 143, worldW, 3);
    ctx.fillStyle = 'rgba(244, 114, 182, 0.55)';
    ctx.fillRect(0, 146, worldW, 2);
    ctx.restore();
    return;
  }

  if (env === 'mansion') {
    // Velvet Blood Chateau: Marble Columns, Crystal Chandeliers & Gilded Wall Panels!
    for (let x = 120; x < worldW; x += 320) {
      ctx.fillStyle = 'rgba(59, 34, 48, 0.78)';
      ctx.fillRect(x, 148, 26, floorY - 148);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.45)';
      ctx.fillRect(x - 4, 148, 34, 10);
      // Hanging crystal chandelier between columns
      const cx = x + 160;
      ctx.strokeStyle = 'rgba(253, 230, 138, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, 146);
      ctx.lineTo(cx, 228);
      ctx.stroke();
      ctx.fillStyle = 'rgba(254, 240, 138, 0.48)';
      ctx.beginPath();
      ctx.arc(cx, 238, 24, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#1b0b16';
    ctx.fillRect(0, 0, worldW, 146);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(0, 143, worldW, 4);
    ctx.restore();
    return;
  }

  if (env === 'underwater') {
    // Sunken Pelagia: Coral-Wrapped Pearl Arches & Swaying Giant Kelp Strands!
    for (let x = 130; x < worldW; x += 310) {
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.42)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(x + 20, floorY);
      ctx.quadraticCurveTo(x + 20 + Math.sin(time * 1.4 + x) * 26, floorY - 220, x + 24, 220);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(x + 150, 320, 74, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'frost') {
    // FROSTWARDEN CITADEL — 3 SWITCHABLE SYMPHONY OF THE NIGHT CATHEDRAL ARCHITECTURES!
    const rn = Math.max(1, Math.min(5, stage.roomNumber ?? 1));
    const isIndoorHall = rn === 2 || rn === 4 || rn === 5;
    const isEclipse = frostStyle === 'crimson_eclipse';
    const isAstral = frostStyle === 'astral_cathedral';
    const bayW = 360;

    // ── Grand Summit Centerpiece Rose Window in Room 5 Boss Arena ──
    if (rn === 5) {
      const cx = worldW * 0.5;
      const cy = 330;
      const roseR = 148;
      const rGlow = ctx.createRadialGradient(cx, cy, 18, cx, cy, roseR * 1.5);
      rGlow.addColorStop(
        0,
        isEclipse
          ? 'rgba(251, 113, 133, 0.38)'
          : isAstral
            ? 'rgba(254, 243, 199, 0.42)'
            : 'rgba(186, 230, 253, 0.34)'
      );
      rGlow.addColorStop(
        0.55,
        isEclipse
          ? 'rgba(159, 18, 57, 0.2)'
          : isAstral
            ? 'rgba(251, 191, 36, 0.2)'
            : 'rgba(56, 189, 248, 0.16)'
      );
      rGlow.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = rGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, roseR * 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = isEclipse
        ? 'rgba(24, 6, 16, 0.78)'
        : isAstral
          ? 'rgba(34, 44, 74, 0.68)'
          : 'rgba(11, 24, 48, 0.72)';
      ctx.beginPath();
      ctx.arc(cx, cy, roseR, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = isEclipse
        ? 'rgba(251, 191, 36, 0.56)'
        : isAstral
          ? 'rgba(254, 243, 199, 0.65)'
          : 'rgba(186, 230, 253, 0.45)';
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, roseR * 0.62, 0, Math.PI * 2);
      ctx.arc(cx, cy, roseR * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      for (let p = 0; p < 12; p++) {
        const ang = (p / 12) * Math.PI * 2 + time * (isEclipse ? 0.12 : isAstral ? -0.06 : 0.03);
        ctx.strokeStyle = isEclipse
          ? p % 2 === 0
            ? 'rgba(244, 63, 94, 0.5)'
            : 'rgba(251, 191, 36, 0.42)'
          : isAstral
            ? p % 2 === 0
              ? 'rgba(251, 191, 36, 0.52)'
              : 'rgba(125, 211, 252, 0.45)'
            : p % 2 === 0
              ? 'rgba(125, 211, 252, 0.42)'
              : 'rgba(167, 139, 250, 0.34)';
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * roseR * 0.24, cy + Math.sin(ang) * roseR * 0.24);
        ctx.lineTo(cx + Math.cos(ang) * roseR, cy + Math.sin(ang) * roseR);
        ctx.stroke();
      }
      // Eclipse Clockface Hands or Astral Astrolabe Cross-Ring!
      if (isEclipse) {
        ctx.strokeStyle = 'rgba(253, 224, 71, 0.72)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(time * 0.25) * roseR * 0.72, cy + Math.sin(time * 0.25) * roseR * 0.72);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(-time * 0.08) * roseR * 0.48, cy + Math.sin(-time * 0.08) * roseR * 0.48);
        ctx.stroke();
      }
    }

    // ── Repeating Cathedral Ribbed Columns, Pointed Lancet Arches, Windows & Swaying Banners ──
    for (let x = 90; x < worldW; x += bayW) {
      const colTop = isIndoorHall ? 95 : 175 + ((x / bayW) % 2) * 32;
      const colH = floorY - colTop;

      // 1. Pointed Gothic Stone Arch spanning across the bay
      ctx.strokeStyle = isEclipse
        ? 'rgba(34, 10, 24, 0.88)'
        : isAstral
          ? 'rgba(198, 206, 226, 0.58)'
          : 'rgba(20, 42, 74, 0.84)';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(x + 22, colTop + 150);
      ctx.quadraticCurveTo(x + 26, colTop + 26, x + bayW * 0.5, colTop - 16);
      ctx.quadraticCurveTo(x + bayW - 26, colTop + 26, x + bayW - 22, colTop + 150);
      ctx.stroke();
      ctx.strokeStyle = isEclipse
        ? 'rgba(251, 113, 133, 0.36)'
        : isAstral
          ? 'rgba(251, 191, 36, 0.55)'
          : 'rgba(186, 230, 253, 0.32)';
      ctx.lineWidth = 2.4;
      ctx.stroke();

      // 2. Cathedral Lancet Window (Indoor Halls) or Ruined Balustrade (Outdoor Ramparts)
      if (isIndoorHall) {
        const wx = x + bayW * 0.5;
        const wy = colTop + 140;
        const winGrad = ctx.createLinearGradient(wx, wy, wx, wy + 240);
        if (isEclipse) {
          winGrad.addColorStop(0, 'rgba(244, 63, 94, 0.34)');
          winGrad.addColorStop(0.5, 'rgba(159, 18, 57, 0.22)');
          winGrad.addColorStop(1, 'rgba(251, 191, 36, 0.14)');
        } else if (isAstral) {
          winGrad.addColorStop(0, 'rgba(254, 243, 199, 0.34)');
          winGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.22)');
          winGrad.addColorStop(1, 'rgba(251, 191, 36, 0.16)');
        } else {
          winGrad.addColorStop(0, 'rgba(125, 211, 252, 0.26)');
          winGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.16)');
          winGrad.addColorStop(1, 'rgba(99, 102, 241, 0.12)');
        }
        ctx.fillStyle = winGrad;
        ctx.beginPath();
        ctx.moveTo(wx - 44, wy + 240);
        ctx.lineTo(wx - 44, wy + 52);
        ctx.quadraticCurveTo(wx - 44, wy, wx, wy - 28);
        ctx.quadraticCurveTo(wx + 44, wy, wx + 44, wy + 52);
        ctx.lineTo(wx + 44, wy + 240);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = isEclipse
          ? 'rgba(251, 191, 36, 0.42)'
          : isAstral
            ? 'rgba(254, 243, 199, 0.54)'
            : 'rgba(148, 197, 238, 0.36)';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(wx, wy - 26);
        ctx.lineTo(wx, wy + 240);
        ctx.moveTo(wx - 44, wy + 100);
        ctx.lineTo(wx + 44, wy + 100);
        ctx.moveTo(wx - 44, wy + 172);
        ctx.lineTo(wx + 44, wy + 172);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(wx, wy + 24, 15, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        ctx.fillStyle = isEclipse
          ? 'rgba(28, 10, 22, 0.78)'
          : isAstral
            ? 'rgba(148, 163, 194, 0.56)'
            : 'rgba(15, 34, 62, 0.68)';
        ctx.fillRect(x + 42, floorY - 52, bayW - 84, 10);
        for (let bal = x + 60; bal < x + bayW - 60; bal += 28) {
          ctx.fillRect(bal, floorY - 42, 10, 42);
        }
        ctx.fillStyle = isEclipse
          ? 'rgba(251, 113, 133, 0.36)'
          : isAstral
            ? 'rgba(254, 243, 199, 0.55)'
            : 'rgba(224, 242, 254, 0.32)';
        ctx.fillRect(x + 42, floorY - 54, bayW - 84, 3);
      }

      // 3. Carved Ribbed Cathedral Column with Stepped Capital & Pedestal Base
      const colGrad = ctx.createLinearGradient(x, colTop, x + 44, colTop);
      if (isEclipse) {
        colGrad.addColorStop(0, 'rgba(22, 9, 19, 0.92)');
        colGrad.addColorStop(0.35, 'rgba(54, 22, 42, 0.88)');
        colGrad.addColorStop(0.7, 'rgba(32, 12, 26, 0.92)');
        colGrad.addColorStop(1, 'rgba(12, 4, 10, 0.95)');
      } else if (isAstral) {
        colGrad.addColorStop(0, 'rgba(116, 130, 164, 0.84)');
        colGrad.addColorStop(0.35, 'rgba(226, 232, 244, 0.86)');
        colGrad.addColorStop(0.7, 'rgba(164, 178, 208, 0.84)');
        colGrad.addColorStop(1, 'rgba(78, 92, 126, 0.9)');
      } else {
        colGrad.addColorStop(0, 'rgba(15, 32, 58, 0.88)');
        colGrad.addColorStop(0.35, 'rgba(36, 68, 108, 0.82)');
        colGrad.addColorStop(0.7, 'rgba(22, 46, 80, 0.88)');
        colGrad.addColorStop(1, 'rgba(9, 20, 38, 0.92)');
      }
      ctx.fillStyle = colGrad;
      ctx.fillRect(x, colTop, 44, colH);

      ctx.strokeStyle = isEclipse
        ? 'rgba(251, 113, 133, 0.24)'
        : isAstral
          ? 'rgba(251, 191, 36, 0.36)'
          : 'rgba(186, 230, 253, 0.25)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(x + 12, colTop + 18);
      ctx.lineTo(x + 12, floorY - 26);
      ctx.moveTo(x + 22, colTop + 18);
      ctx.lineTo(x + 22, floorY - 26);
      ctx.moveTo(x + 32, colTop + 18);
      ctx.lineTo(x + 32, floorY - 26);
      ctx.stroke();

      // Stepped Capital & Pedestal Plinth
      ctx.fillStyle = isEclipse
        ? 'rgba(64, 24, 42, 0.94)'
        : isAstral
          ? 'rgba(217, 164, 65, 0.86)'
          : 'rgba(30, 58, 96, 0.92)';
      ctx.fillRect(x - 10, colTop, 64, 16);
      ctx.fillRect(x - 6, colTop + 16, 56, 10);
      ctx.fillRect(x - 10, floorY - 26, 64, 26);
      ctx.fillStyle = isEclipse
        ? 'rgba(253, 164, 175, 0.45)'
        : isAstral
          ? 'rgba(254, 249, 195, 0.65)'
          : 'rgba(224, 242, 254, 0.42)';
      ctx.fillRect(x - 10, colTop, 64, 3);
      // Hanging icicles beneath column capital
      ctx.fillStyle = isEclipse
        ? 'rgba(253, 164, 175, 0.42)'
        : isAstral
          ? 'rgba(224, 242, 254, 0.62)'
          : 'rgba(186, 230, 253, 0.5)';
      for (let ic = 0; ic < 4; ic++) {
        const icx = x - 4 + ic * 16;
        ctx.beginPath();
        ctx.moveTo(icx, colTop + 26);
        ctx.lineTo(icx + 3.5, colTop + 42 + ((ic * 7) % 14));
        ctx.lineTo(icx + 7, colTop + 26);
        ctx.closePath();
        ctx.fill();
      }

      // 4. Swaying Heraldic Cathedral Banner
      const sway = Math.sin(time * 2.1 + x * 0.015) * 6;
      const bx = x + 108;
      const by = colTop + 98;
      ctx.fillStyle = isAstral ? '#d9a441' : '#64748b';
      ctx.fillRect(bx - 8, by - 4, 68, 5);
      const banGrad = ctx.createLinearGradient(bx, by, bx, by + 168);
      if (isEclipse) {
        banGrad.addColorStop(0, 'rgba(136, 19, 55, 0.9)');
        banGrad.addColorStop(0.65, 'rgba(76, 5, 25, 0.88)');
        banGrad.addColorStop(1, 'rgba(28, 5, 16, 0.78)');
      } else if (isAstral) {
        banGrad.addColorStop(0, 'rgba(15, 118, 110, 0.86)');
        banGrad.addColorStop(0.65, 'rgba(17, 94, 89, 0.82)');
        banGrad.addColorStop(1, 'rgba(19, 78, 74, 0.72)');
      } else {
        banGrad.addColorStop(0, 'rgba(30, 58, 138, 0.86)');
        banGrad.addColorStop(0.65, 'rgba(23, 37, 84, 0.84)');
        banGrad.addColorStop(1, 'rgba(15, 23, 42, 0.72)');
      }
      ctx.fillStyle = banGrad;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + 52, by);
      ctx.lineTo(bx + 52 + sway, by + 142);
      ctx.lineTo(bx + 26 + sway * 1.15, by + 174);
      ctx.lineTo(bx + sway, by + 142);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = isEclipse
        ? 'rgba(251, 191, 36, 0.72)'
        : isAstral
          ? 'rgba(254, 240, 138, 0.78)'
          : 'rgba(186, 230, 253, 0.62)';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      const starX = bx + 26 + sway * 0.45;
      const starY = by + 72;
      ctx.fillStyle = isEclipse
        ? 'rgba(251, 191, 36, 0.78)'
        : isAstral
          ? 'rgba(254, 243, 199, 0.85)'
          : 'rgba(186, 230, 253, 0.72)';
      ctx.beginPath();
      ctx.moveTo(starX, starY - 18);
      ctx.lineTo(starX + 5, starY - 5);
      ctx.lineTo(starX + 16, starY);
      ctx.lineTo(starX + 5, starY + 5);
      ctx.lineTo(starX, starY + 18);
      ctx.lineTo(starX - 5, starY + 5);
      ctx.lineTo(starX - 16, starY);
      ctx.lineTo(starX - 5, starY - 5);
      ctx.closePath();
      ctx.fill();

      // 5. Iron-Caged Gothic Wall Sconce mounted on Column
      const lx = x + 22;
      const ly = colTop + 210;
      const fPulse = 0.75 + Math.sin(time * 7.5 + x * 0.03) * 0.22;
      const lGlow = ctx.createRadialGradient(lx, ly, 3, lx, ly, 62);
      if (isEclipse) {
        lGlow.addColorStop(0, `rgba(251, 113, 133, ${0.48 * fPulse})`);
        lGlow.addColorStop(0.5, `rgba(244, 63, 94, ${0.18 * fPulse})`);
        lGlow.addColorStop(1, 'rgba(244, 63, 94, 0)');
      } else if (isAstral) {
        lGlow.addColorStop(0, `rgba(254, 243, 199, ${0.52 * fPulse})`);
        lGlow.addColorStop(0.5, `rgba(251, 191, 36, ${0.18 * fPulse})`);
        lGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
      } else {
        lGlow.addColorStop(0, `rgba(125, 211, 252, ${0.42 * fPulse})`);
        lGlow.addColorStop(0.5, `rgba(56, 189, 248, ${0.14 * fPulse})`);
        lGlow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lx, ly, 62, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = isAstral ? '#b45309' : '#1e293b';
      ctx.fillRect(lx - 7, ly - 10, 14, 20);
      ctx.fillStyle = isEclipse
        ? `rgba(254, 202, 202, ${fPulse})`
        : isAstral
          ? `rgba(254, 249, 195, ${fPulse})`
          : `rgba(186, 230, 253, ${fPulse})`;
      ctx.beginPath();
      ctx.arc(lx, ly, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    return;
  }

  if (env === 'barbaric') {
    // Ironhorn Bloodlands: Spiked Timber Palisade Stakes & Curved Mammoth-Tusk Archways!
    for (let x = 120; x < worldW; x += 300) {
      ctx.fillStyle = 'rgba(69, 26, 3, 0.82)';
      for (let s = 0; s < 4; s++) {
        const sx = x + s * 24;
        ctx.beginPath();
        ctx.moveTo(sx, floorY);
        ctx.lineTo(sx, 290 + (s % 2) * 35);
        ctx.lineTo(sx + 8, 255 + (s % 2) * 35);
        ctx.lineTo(sx + 16, 290 + (s % 2) * 35);
        ctx.lineTo(sx + 16, floorY);
        ctx.closePath();
        ctx.fill();
      }
      // Curved ivory tusk gate
      ctx.strokeStyle = 'rgba(254, 243, 199, 0.48)';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(x + 170, floorY);
      ctx.quadraticCurveTo(x + 150, floorY - 180, x + 205, floorY - 255);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  if (env === 'dragon') {
    if (stage.dragonExterior) {
      // STAGE 1 OUTDOOR SEA-CLIFF APPROACH -> COLOSSAL DRAGON-SKULL COVE MOUTH!
      const mouthX = worldW - 920;

      // Coastal wind-bent pines, ancient protruding dragon ribs & cultist jade-lantern wayposts across exterior
      for (let x = 140; x < mouthX - 60; x += 320) {
        // Giant bleached dragon rib curving out of coastal cliff
        ctx.strokeStyle = 'rgba(226, 232, 240, 0.42)';
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x + 40, floorY + 20);
        ctx.quadraticCurveTo(x + 12, floorY - 210, x + 135, floorY - 320);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x + 56, floorY + 20);
        ctx.quadraticCurveTo(x + 32, floorY - 195, x + 140, floorY - 305);
        ctx.stroke();

        // Cultist crimson warning banner & weathered dock lantern post
        const postX = x + 210;
        ctx.fillStyle = 'rgba(71, 45, 34, 0.85)';
        ctx.fillRect(postX, floorY - 190, 10, 190);
        ctx.fillRect(postX - 18, floorY - 184, 46, 7);
        // Fluttering crimson cult pennant
        const flutter = Math.sin(time * 3.1 + x * 0.02) * 9;
        ctx.fillStyle = 'rgba(153, 27, 27, 0.82)';
        ctx.beginPath();
        ctx.moveTo(postX + 10, floorY - 176);
        ctx.lineTo(postX + 46 + flutter, floorY - 160);
        ctx.lineTo(postX + 10, floorY - 134);
        ctx.closePath();
        ctx.fill();
        // Hanging jade sea-lantern
        const ly = floorY - 162;
        const lGlow = ctx.createRadialGradient(postX - 12, ly, 2, postX - 12, ly, 28);
        lGlow.addColorStop(0, 'rgba(52, 211, 153, 0.52)');
        lGlow.addColorStop(1, 'rgba(52, 211, 153, 0)');
        ctx.fillStyle = lGlow;
        ctx.beginPath();
        ctx.arc(postX - 12, ly, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#34d399';
        ctx.fillRect(postX - 17, ly - 7, 10, 14);
      }

      // RIGHT SIDE: COLOSSAL CARVED SEA-CLIFF HEADLAND & DRAGON-SKULL COVE MOUTH (x = mouthX..worldW)
      ctx.fillStyle = '#18242e';
      ctx.beginPath();
      ctx.moveTo(mouthX - 40, floorY + 240);
      ctx.lineTo(mouthX + 20, 420);
      ctx.lineTo(mouthX + 140, 140);
      ctx.lineTo(mouthX + 340, 0);
      ctx.lineTo(worldW + 60, 0);
      ctx.lineTo(worldW + 60, floorY + 240);
      ctx.closePath();
      ctx.fill();

      // Deep dark sea-cave maw opening into the cliff
      const mawX = mouthX + 180;
      ctx.fillStyle = '#071418';
      ctx.beginPath();
      ctx.moveTo(mawX, floorY + 200);
      ctx.lineTo(mawX, 460);
      ctx.quadraticCurveTo(mawX + 220, 220, worldW + 40, 260);
      ctx.lineTo(worldW + 40, floorY + 200);
      ctx.closePath();
      ctx.fill();

      // Ghostly emerald cove-draft glowing out of the dragon-skull entrance!
      const draftGlow = ctx.createRadialGradient(mawX + 340, 680, 40, mawX + 340, 680, 440);
      draftGlow.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
      draftGlow.addColorStop(0.55, 'rgba(20, 184, 166, 0.12)');
      draftGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = draftGlow;
      ctx.fillRect(mouthX - 40, 220, worldW - mouthX + 80, floorY);

      // Colossal bleached fossilized Dragon Skull Brow & Fangs arching over the cavern mouth!
      ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
      ctx.beginPath();
      ctx.moveTo(mawX - 18, 495);
      ctx.quadraticCurveTo(mawX + 160, 250, mawX + 420, 290);
      ctx.lineTo(mawX + 390, 355);
      ctx.quadraticCurveTo(mawX + 175, 325, mawX + 36, 515);
      ctx.closePath();
      ctx.fill();
      // Giant downward fossil dragon fangs lining the cave arch
      for (let f = 0; f < 5; f++) {
        const fx = mawX + 55 + f * 72;
        const fy = 405 - Math.sin((f / 4) * Math.PI) * 70;
        const fh = 52 + (f % 2) * 24;
        ctx.beginPath();
        ctx.moveTo(fx - 14, fy);
        ctx.lineTo(fx + 14, fy);
        ctx.lineTo(fx + 2, fy + fh);
        ctx.closePath();
        ctx.fill();
      }
      // Cultist crimson ceremonial banners flanking the Cove Mouth
      for (let b = 0; b < 3; b++) {
        const bx = mawX + 110 + b * 230;
        const sway = Math.sin(time * 2.1 + b) * 7;
        ctx.fillStyle = 'rgba(153, 27, 27, 0.85)';
        ctx.beginPath();
        ctx.moveTo(bx - 18, 390);
        ctx.lineTo(bx + 18, 390);
        ctx.lineTo(bx + 14 + sway, 580);
        ctx.lineTo(bx + sway, 552);
        ctx.lineTo(bx - 14 + sway, 580);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
        ctx.lineWidth = 2;
        ctx.strokeRect(bx - 9, 415, 18, 95);
      }

      ctx.restore();
      return;
    }

    // SUBTERRANEAN DRAGON-BONE COVE ARCHITECTURE (Depths 1 -> 5!)
    const depth = Math.max(1, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));

    // Jagged sea-cavern ceiling crust & stalactites
    const ceilFill = ['#0d1f24', '#09181d', '#071217', '#100812', '#0b040c'][depth - 1];
    ctx.fillStyle = ceilFill;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(worldW, 0);
    for (let sx = worldW; sx >= 0; sx -= 110) {
      const drop = 48 + Math.abs(Math.sin(sx * 0.017)) * 78;
      ctx.lineTo(sx, drop);
    }
    ctx.closePath();
    ctx.fill();

    // Colossal Arched Dragon Ribcages + Cultist Crimson-Jade Shrines & Hanging Incense Censers!
    const spacing = depth === 5 ? 360 : 390;
    for (let x = 140; x < worldW; x += spacing) {
      // Titanic curved Dragon Ribcage arching from floor to cavern vault
      const ribAlpha = depth === 1 ? 0.34 : depth === 2 ? 0.42 : depth === 3 ? 0.46 : 0.36;
      ctx.strokeStyle = depth >= 4 ? `rgba(214, 203, 196, ${ribAlpha})` : `rgba(226, 232, 240, ${ribAlpha})`;
      ctx.lineWidth = 14;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x - 10, floorY + 20);
      ctx.quadraticCurveTo(x - 55, floorY * 0.42, x + 150, 95);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 290, floorY + 20);
      ctx.quadraticCurveTo(x + 335, floorY * 0.42, x + 145, 95);
      ctx.stroke();

      // Fossilized background Dragon Skull embedded in cavern wall (Depths 2-4)
      if (depth >= 2 && depth <= 4 && ((Math.floor(x / spacing)) % 2 === 1)) {
        const skX = x + 140;
        const skY = Math.max(260, floorY * 0.48);
        ctx.fillStyle = depth >= 4 ? 'rgba(68, 52, 56, 0.56)' : 'rgba(148, 163, 184, 0.22)';
        ctx.beginPath();
        ctx.moveTo(skX - 65, skY - 26);
        ctx.lineTo(skX + 65, skY - 26);
        ctx.lineTo(skX + 86, skY + 24);
        ctx.lineTo(skX + 26, skY + 58);
        ctx.lineTo(skX - 26, skY + 58);
        ctx.lineTo(skX - 86, skY + 24);
        ctx.closePath();
        ctx.fill();
        // Sweeping skull horns
        ctx.strokeStyle = depth >= 4 ? 'rgba(168, 162, 158, 0.38)' : 'rgba(203, 213, 225, 0.25)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(skX - 52, skY - 24);
        ctx.quadraticCurveTo(skX - 96, skY - 72, skX - 120, skY - 104);
        ctx.moveTo(skX + 52, skY - 24);
        ctx.quadraticCurveTo(skX + 96, skY - 72, skX + 120, skY - 104);
        ctx.stroke();
        // Glowing cult-awakened eye sockets in deeper cemetery vaults (Depth 3-4)
        if (depth >= 3) {
          const eyeCol = depth >= 4 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(52, 211, 153, 0.45)';
          ctx.fillStyle = eyeCol;
          ctx.beginPath();
          ctx.ellipse(skX - 28, skY + 8, 11, 5, 0.25, 0, Math.PI * 2);
          ctx.ellipse(skX + 28, skY + 8, 11, 5, -0.25, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cultist Vermilion Torii-Shrine Frame & Swaying Crimson Banners erected among the dragon bones!
      const shrineTop = Math.max(190, floorY - 640);
      ctx.fillStyle = depth >= 4 ? 'rgba(92, 17, 29, 0.65)' : 'rgba(127, 29, 29, 0.58)';
      ctx.fillRect(x + 62, shrineTop, 18, floorY - shrineTop);
      ctx.fillRect(x + 196, shrineTop, 18, floorY - shrineTop);
      ctx.fillStyle = depth >= 4 ? 'rgba(127, 29, 29, 0.72)' : 'rgba(153, 27, 27, 0.66)';
      ctx.fillRect(x + 42, shrineTop + 26, 192, 12);
      ctx.fillStyle = depth >= 4 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(52, 211, 153, 0.5)';
      ctx.fillRect(x + 42, shrineTop + 26, 192, 3);

      // Curved shrine roof eave
      ctx.fillStyle = depth >= 4 ? 'rgba(59, 13, 24, 0.85)' : 'rgba(6, 78, 59, 0.78)';
      ctx.beginPath();
      ctx.moveTo(x + 22, shrineTop + 12);
      ctx.quadraticCurveTo(x + 90, shrineTop + 4, x + 138, shrineTop - 26);
      ctx.quadraticCurveTo(x + 186, shrineTop + 4, x + 254, shrineTop + 12);
      ctx.lineTo(x + 236, shrineTop + 24);
      ctx.lineTo(x + 40, shrineTop + 24);
      ctx.closePath();
      ctx.fill();

      // Hanging glowing jade/amber cultist censer lantern swaying under the ribcage arch
      const swayX = Math.sin(time * 1.5 + x * 0.015) * 8;
      const lx = x + 138 + swayX;
      const ly = shrineTop + 115 + Math.sin(time * 1.8 + x * 0.02) * 10;
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.32)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x + 138, shrineTop + 38);
      ctx.lineTo(lx, ly - 14);
      ctx.stroke();

      const lGlow = ctx.createRadialGradient(lx, ly, 4, lx, ly, 44);
      lGlow.addColorStop(0, depth >= 4 ? 'rgba(251, 191, 36, 0.46)' : 'rgba(52, 211, 153, 0.42)');
      lGlow.addColorStop(1, 'rgba(52, 211, 153, 0)');
      ctx.fillStyle = lGlow;
      ctx.beginPath();
      ctx.arc(lx, ly, 44, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = depth >= 4 ? '#991b1b' : '#065f46';
      ctx.fillRect(lx - 8, ly - 12, 16, 22);
      ctx.fillStyle = depth >= 4 ? '#fde047' : '#a7f3d0';
      ctx.fillRect(lx - 5, ly - 8, 10, 14);
    }

    // DEPTH 5 (FINAL BOSS · HEART OF THE COVE): Monumental Coiled Ancient Dragon Shrine & Breathing Ember-Jade Heart!
    if (depth === 5) {
      const cx = worldW * 0.54;
      const cy = floorY - 370;
      const breath = 0.78 + Math.sin(time * 1.45) * 0.22;

      // Colossal radiant emerald-amber dragon aura behind the central amphitheater
      const heartGlow = ctx.createRadialGradient(cx, cy, 35, cx, cy, 420);
      heartGlow.addColorStop(0, `rgba(251, 191, 36, ${0.28 * breath})`);
      heartGlow.addColorStop(0.45, `rgba(16, 185, 129, ${0.22 * breath})`);
      heartGlow.addColorStop(1, 'rgba(16, 185, 129, 0)');
      ctx.fillStyle = heartGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, 420, 0, Math.PI * 2);
      ctx.fill();

      // Monumental fossilized ancient dragon horns framing the slumbering throne vault
      ctx.strokeStyle = 'rgba(231, 229, 228, 0.45)';
      ctx.lineWidth = 22;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx - 210, floorY);
      ctx.bezierCurveTo(cx - 340, cy + 120, cx - 280, cy - 160, cx - 120, cy - 230);
      ctx.moveTo(cx + 210, floorY);
      ctx.bezierCurveTo(cx + 340, cy + 120, cx + 280, cy - 160, cx + 120, cy - 230);
      ctx.stroke();

      // Rotating ancient draconic summoning halo etched behind the sleeping wyrm's bed
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.14);
      ctx.strokeStyle = `rgba(251, 191, 36, ${0.34 * breath})`;
      ctx.lineWidth = 3;
      ctx.setLineDash([18, 14]);
      ctx.beginPath();
      ctx.arc(0, 0, 175, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(52, 211, 153, ${0.32 * breath})`;
      ctx.setLineDash([10, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, 125, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Slumbering colossal shadow-wyrm eyes glowing through the deep vault mist
      ctx.fillStyle = `rgba(254, 240, 138, ${0.55 * breath})`;
      ctx.beginPath();
      ctx.ellipse(cx - 58, cy - 42, 24, 7, 0.22, 0, Math.PI * 2);
      ctx.ellipse(cx + 58, cy - 42, 24, 7, -0.22, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
    return;
  }

  if (env === 'cemetery') {
    if (rn === 1) {
      // Room 1 · Moonlit Graveyard: Wrought-iron cemetery fence, leaning moss-draped headstones, iron lantern posts & stone crosses
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.78)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, floorY - 56);
      ctx.lineTo(worldW, floorY - 56);
      ctx.moveTo(0, floorY - 18);
      ctx.lineTo(worldW, floorY - 18);
      ctx.stroke();
      for (let fx = 24; fx < worldW; fx += 28) {
        ctx.fillStyle = 'rgba(30, 41, 59, 0.72)';
        ctx.fillRect(fx, floorY - 68, 3, 68);
        ctx.beginPath();
        ctx.moveTo(fx - 2, floorY - 68);
        ctx.lineTo(fx + 1.5, floorY - 78);
        ctx.lineTo(fx + 5, floorY - 68);
        ctx.closePath();
        ctx.fill();
      }
      for (let x = 90; x < worldW; x += 230) {
        ctx.fillStyle = 'rgba(48, 56, 76, 0.78)';
        // Rounded leaning tombstone
        ctx.beginPath();
        ctx.arc(x + 40, floorY - 46, 19, Math.PI, 0);
        ctx.lineTo(x + 59, floorY);
        ctx.lineTo(x + 21, floorY);
        ctx.closePath();
        ctx.fill();
        // Tall weathered cemetery cross
        ctx.fillRect(x + 132, floorY - 116, 12, 116);
        ctx.fillRect(x + 112, floorY - 94, 52, 10);
        // Flickering teal grave-lantern post every second interval
        if (Math.floor(x / 230) % 2 === 0) {
          const lx = x + 195;
          ctx.fillStyle = '#1e293b';
          ctx.fillRect(lx - 2, floorY - 135, 4, 135);
          ctx.fillRect(lx - 2, floorY - 135, 18, 3);
          ctx.fillStyle = 'rgba(56, 189, 248, 0.34)';
          ctx.beginPath();
          ctx.arc(lx + 14, floorY - 122, 15, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#7dd3fc';
          ctx.fillRect(lx + 11, floorY - 127, 6, 9);
        }
      }
    } else if (rn === 2) {
      // Room 2 · Bell-Tower Ossuary: Tall belfry masonry piers, suspended bronze tolling bells & tattered mourning banners
      for (let x = 130; x < worldW; x += 320) {
        ctx.fillStyle = theme.archColor;
        ctx.fillRect(x, 145, 42, worldH - 145);
        // Hanging bronze funeral bell & frayed rope
        const bx = x + 160;
        const sway = Math.sin(time * 1.8 + x * 0.01) * 9;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(bx, 150);
        ctx.lineTo(bx + sway, 280);
        ctx.stroke();
        ctx.fillStyle = 'rgba(108, 136, 122, 0.65)';
        ctx.beginPath();
        ctx.moveTo(bx + sway - 14, 276);
        ctx.lineTo(bx + sway + 14, 276);
        ctx.lineTo(bx + sway + 24, 316);
        ctx.lineTo(bx + sway - 24, 316);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(192, 132, 252, 0.55)';
        ctx.beginPath();
        ctx.arc(bx + sway, 318, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#120b24';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#7c3aed';
      ctx.fillRect(0, 145, worldW, 7);
    } else if (rn === 3) {
      // Room 3 · Sunken Catacombs: Stacked skull-wall ossuary niches with glowing teal sparks & swinging censers
      for (let x = 120; x < worldW; x += 300) {
        ctx.fillStyle = theme.archColor;
        ctx.fillRect(x, 145, 42, worldH - 145);
        // Recessed arched skull-niche alcove between pillars
        const nx = x + 150;
        ctx.fillStyle = 'rgba(6, 20, 22, 0.72)';
        ctx.beginPath();
        ctx.arc(nx, floorY - 125, 42, Math.PI, 0);
        ctx.lineTo(nx + 42, floorY - 35);
        ctx.lineTo(nx - 42, floorY - 35);
        ctx.closePath();
        ctx.fill();
        // Rows of tiny bleached skulls stacked inside alcove
        for (let row = 0; row < 3; row++) {
          for (let col = -2; col <= 2; col++) {
            const sx = nx + col * 14;
            const sy = floorY - 52 - row * 22;
            ctx.fillStyle = 'rgba(214, 208, 196, 0.48)';
            ctx.beginPath();
            ctx.arc(sx, sy, 5.5, 0, Math.PI * 2);
            ctx.fill();
            if ((row + col + Math.floor(x / 300)) % 4 === 0) {
              ctx.fillStyle = 'rgba(45, 212, 191, 0.72)';
              ctx.fillRect(sx - 2, sy - 1, 1.5, 1.5);
              ctx.fillRect(sx + 1, sy - 1, 1.5, 1.5);
            }
          }
        }
        // Swinging emerald-teal catacomb censer
        const sway = Math.sin(time * 1.6 + x * 0.01) * 7;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(nx, 150);
        ctx.lineTo(nx + sway, 305);
        ctx.stroke();
        ctx.fillStyle = 'rgba(45, 212, 191, 0.58)';
        ctx.beginPath();
        ctx.arc(nx + sway, 316, 10, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#061417';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#0d9488';
      ctx.fillRect(0, 145, worldW, 7);
    } else if (rn === 4) {
      // Room 4 · Mausoleum of Hollows: Marble colonnade, weeping angel silhouettes & amethyst soul-lanterns
      for (let x = 140; x < worldW; x += 330) {
        ctx.fillStyle = theme.archColor;
        ctx.fillRect(x, 145, 44, worldH - 145);
        // Silhouetted weeping statue plinth
        const sx = x + 165;
        ctx.fillStyle = 'rgba(82, 54, 118, 0.42)';
        ctx.fillRect(sx - 24, floorY - 34, 48, 34);
        ctx.beginPath();
        ctx.moveTo(sx - 16, floorY - 34);
        ctx.lineTo(sx - 10, floorY - 122);
        ctx.lineTo(sx + 10, floorY - 122);
        ctx.lineTo(sx + 16, floorY - 34);
        ctx.closePath();
        ctx.fill();
        // Draped stone angel wings
        ctx.beginPath();
        ctx.moveTo(sx - 8, floorY - 106);
        ctx.lineTo(sx - 44, floorY - 134);
        ctx.lineTo(sx - 30, floorY - 68);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(sx + 8, floorY - 106);
        ctx.lineTo(sx + 44, floorY - 134);
        ctx.lineTo(sx + 30, floorY - 68);
        ctx.closePath();
        ctx.fill();
        // Hanging violet soul-lantern
        const sway = Math.sin(time * 1.5 + x * 0.01) * 7;
        ctx.strokeStyle = 'rgba(192, 132, 252, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, 150);
        ctx.lineTo(sx + sway, 295);
        ctx.stroke();
        ctx.fillStyle = 'rgba(192, 132, 252, 0.62)';
        ctx.beginPath();
        ctx.arc(sx + sway, 306, 11, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#120720';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#9333ea';
      ctx.fillRect(0, 145, worldW, 7);
    } else {
      // Room 5 · Vespera's Arch-Necromancer Ossuary: Giant Bone-Ribbed Cathedral Archway & Twin Soul-Braziers
      const cx = worldW * 0.52;
      for (const dx of [-540, -280, 280, 540]) {
        ctx.fillStyle = theme.archColor;
        ctx.fillRect(cx + dx - 22, 145, 44, floorY - 145);
        // Bone-rib collar rings around pillars
        ctx.fillStyle = 'rgba(214, 208, 196, 0.34)';
        for (let ry = 230; ry < floorY - 80; ry += 95) {
          ctx.fillRect(cx + dx - 26, ry, 52, 9);
        }
      }
      ctx.strokeStyle = 'rgba(94, 234, 212, 0.46)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(cx, floorY - 185, 160, Math.PI, 0);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(192, 132, 252, 0.42)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(cx, floorY - 185, 122, Math.PI, 0);
      ctx.stroke();
      ctx.fillStyle = '#13081f';
      ctx.fillRect(0, 0, worldW, 145);
      ctx.fillStyle = '#7e22ce';
      ctx.fillRect(0, 145, worldW, 7);
    }
    ctx.restore();
    return;
  }

  if (env === 'foundry') {
    // =========================================================================
    // BRIMSTONE SANCTUM WORLD ARCHITECTURE — 5 Distinct Infernal Foundry Wings!
    // =========================================================================
    const pulse = 0.72 + Math.sin(time * 4.5) * 0.24;
    for (let x = 130; x < worldW; x += 320) {
      // Heavy ribbed volcanic smelter columns
      ctx.fillStyle = theme.archColor;
      ctx.fillRect(x, 145, 48, worldH - 145);
      // Glowing molten channel flowing down column center
      ctx.fillStyle = `rgba(249, 115, 22, ${0.34 * pulse})`;
      ctx.fillRect(x + 19, 155, 10, worldH - 155);
      ctx.fillStyle = `rgba(254, 240, 138, ${0.24 * pulse})`;
      ctx.fillRect(x + 22, 155, 4, worldH - 155);

      if (rn === 1 || rn === 4) {
        // Arched iron furnace window glowing cherry-orange between columns
        ctx.fillStyle = 'rgba(22, 8, 6, 0.72)';
        ctx.beginPath();
        ctx.arc(x + 184, 345, 52, Math.PI, 0);
        ctx.lineTo(x + 236, 470);
        ctx.lineTo(x + 132, 470);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = `rgba(249, 115, 22, ${0.22 * pulse})`;
        ctx.fillRect(x + 144, 355, 80, 105);
        // Iron furnace grate mullions
        ctx.fillStyle = '#1c0a06';
        for (let b = 0; b < 3; b++) {
          ctx.fillRect(x + 158 + b * 24, 300, 6, 170);
        }
      } else if (rn === 2) {
        // Suspended dripping molten crucible buckets between pillars
        const sway = Math.sin(time * 1.4 + x * 0.01) * 7;
        ctx.strokeStyle = 'rgba(120, 113, 108, 0.52)';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(x + 180, 148);
        ctx.lineTo(x + 180 + sway, 330);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#291513';
        ctx.fillRect(x + 152 + sway, 326, 56, 44);
        ctx.fillStyle = `rgba(251, 146, 60, ${0.65 * pulse})`;
        ctx.fillRect(x + 156 + sway, 322, 48, 7);
      } else if (rn === 3) {
        // Twin forged chains & glowing anvil-crest banner
        ctx.strokeStyle = 'rgba(120, 113, 108, 0.5)';
        ctx.lineWidth = 4;
        ctx.setLineDash([8, 6]);
        ctx.beginPath();
        ctx.moveTo(x + 150, 148);
        ctx.lineTo(x + 150, 440);
        ctx.moveTo(x + 210, 148);
        ctx.lineTo(x + 210, 440);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(154, 52, 18, 0.52)';
        ctx.fillRect(x + 158, 225, 44, 118);
        ctx.fillStyle = 'rgba(253, 224, 71, 0.5)';
        ctx.fillRect(x + 168, 260, 24, 14);
      } else {
        // Room 5 · Heart of the Caldera: Blazing molten runes carved onto colossal caldera pillars
        ctx.strokeStyle = `rgba(251, 146, 60, ${0.5 * pulse})`;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(x + 8, 230, 32, 86);
        ctx.strokeRect(x + 8, 345, 32, 86);
      }
    }
    // Overhead heavy cast-iron smelter girder ceiling (open crater rim on Room 5!)
    if (rn !== 5) {
      ctx.fillStyle = '#1c0a06';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#c2410c';
      ctx.fillRect(0, 145, worldW, 7);
    } else {
      ctx.fillStyle = 'rgba(28, 10, 6, 0.65)';
      ctx.fillRect(0, 0, worldW, 64);
      ctx.fillStyle = '#ea580c';
      ctx.fillRect(0, 62, worldW, 5);
    }
    ctx.restore();
    return;
  }

  if (env === 'eclipse') {
    // Eclipse Citadel: Obsidian Monolith Pillars & Crimson Gauntlet Banners
    for (let x = 140; x < worldW; x += 320) {
      ctx.fillStyle = theme.archColor;
      ctx.fillRect(x, 145, 44, worldH - 145);
      ctx.fillStyle = 'rgba(255, 46, 99, 0.42)';
      ctx.fillRect(x + 18, 155, 8, worldH - 155);
    }
    ctx.fillStyle = '#12030e';
    ctx.fillRect(0, 0, worldW, 148);
    ctx.fillStyle = '#e11d48';
    ctx.fillRect(0, 145, worldW, 7);
    ctx.restore();
    return;
  }

  if (isGoblin) {
    // =========================================================================
    // GOBLIN DARK FORTRESS ARCHITECTURE (5 Unmistakably Dark Descent Zones!)
    // =========================================================================
    if (rn === 1) {
      // STAGE 1: Fortress Entrance & Iron-Spike Gatehouse — Spiked Palisades, Stone Buttresses & Exterior Hanging Cages!
      for (let x = 70; x < worldW; x += 310) {
        ctx.fillStyle = 'rgba(32, 24, 18, 0.85)';
        for (let p = 0; p < 9; p++) {
          const px = x + p * 22;
          const topOffset = p % 2 === 0 ? 188 : 168;
          ctx.beginPath();
          ctx.moveTo(px, floorY);
          ctx.lineTo(px, floorY - topOffset + 22);
          ctx.lineTo(px + 9, floorY - topOffset);
          ctx.lineTo(px + 18, floorY - topOffset + 22);
          ctx.lineTo(px + 18, floorY);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = 'rgba(148, 163, 184, 0.42)';
          ctx.beginPath();
          ctx.moveTo(px + 3, floorY - topOffset + 14);
          ctx.lineTo(px + 9, floorY - topOffset);
          ctx.lineTo(px + 15, floorY - topOffset + 14);
          ctx.closePath();
          ctx.fill();
          ctx.fillStyle = 'rgba(32, 24, 18, 0.85)';
        }
        ctx.fillStyle = 'rgba(64, 44, 28, 0.8)';
        ctx.fillRect(x, floorY - 122, 196, 10);
        ctx.fillRect(x, floorY - 46, 196, 10);
        // Stone gatehouse buttress + hanging iron warning cage + blood-red tattered banner
        const bx = x + 225;
        ctx.fillStyle = 'rgba(28, 32, 30, 0.84)';
        ctx.fillRect(bx, floorY - 275, 52, 275);
        ctx.fillRect(bx - 10, floorY - 285, 72, 14);
        const sway = Math.sin(time * 2.1 + x * 0.01) * 5;
        ctx.fillStyle = 'rgba(127, 29, 29, 0.72)';
        ctx.beginPath();
        ctx.moveTo(bx + 10, floorY - 255);
        ctx.lineTo(bx + 42, floorY - 255);
        ctx.lineTo(bx + 42 + sway, floorY - 170);
        ctx.lineTo(bx + 26 + sway, floorY - 190);
        ctx.lineTo(bx + 10 + sway, floorY - 170);
        ctx.closePath();
        ctx.fill();
      }
    } else if (rn === 2) {
      // STAGE 2: Inside the Fortress — Heavy Stone Vault Piers, Iron Portcullis Gates & Swaying Overhead Cages!
      for (let x = 110; x < worldW; x += 340) {
        ctx.fillStyle = 'rgba(30, 29, 28, 0.85)';
        ctx.fillRect(x, 148, 52, floorY - 148);
        ctx.fillRect(x - 10, floorY - 322, 72, 16);
        // Iron portcullis archway between piers
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
        ctx.lineWidth = 4;
        ctx.strokeRect(x + 70, floorY - 200, 140, 200);
        for (let bar = 1; bar <= 4; bar++) {
          ctx.beginPath();
          ctx.moveTo(x + 70 + bar * 28, floorY - 200);
          ctx.lineTo(x + 70 + bar * 28, floorY);
          ctx.stroke();
        }
        // Overhead swaying iron cage on heavy chains
        const cx = x + 248;
        const sway = Math.sin(time * 1.5 + x * 0.01) * 7;
        ctx.strokeStyle = 'rgba(100, 116, 139, 0.5)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(cx, 150);
        ctx.lineTo(cx + sway, floorY - 230);
        ctx.stroke();
        ctx.fillStyle = 'rgba(9, 11, 16, 0.72)';
        ctx.fillRect(cx + sway - 18, floorY - 230, 36, 48);
        ctx.strokeRect(cx + sway - 18, floorY - 230, 36, 48);
        ctx.beginPath();
        ctx.moveTo(cx + sway - 6, floorY - 230);
        ctx.lineTo(cx + sway - 6, floorY - 182);
        ctx.moveTo(cx + sway + 6, floorY - 230);
        ctx.lineTo(cx + sway + 6, floorY - 182);
        ctx.stroke();
      }
      ctx.fillStyle = '#120f0d';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#3f2e21';
      ctx.fillRect(0, 144, worldW, 10);
    } else if (rn === 3) {
      // STAGE 3: The Barracks & Flesh-Kennels — Low Iron-Braced Ceiling, Weapon Racks, Bunk-Frames, Kennels & Chains!
      for (let x = 130; x < worldW; x += 320) {
        ctx.fillStyle = 'rgba(26, 28, 25, 0.88)';
        ctx.fillRect(x, 145, 36, worldH - 145);
        // Diagonal iron-bolted ceiling braces
        ctx.strokeStyle = 'rgba(72, 48, 28, 0.68)';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(x + 36, 232);
        ctx.lineTo(x + 106, 150);
        ctx.moveTo(x, 232);
        ctx.lineTo(x - 70, 150);
        ctx.stroke();

        // Barracks Crude Timber Bunk & Barred Feral Kennel Pen along floor
        const kx = x + 110;
        ctx.fillStyle = 'rgba(12, 14, 12, 0.8)';
        ctx.fillRect(kx, floorY - 110, 130, 110);
        ctx.strokeStyle = 'rgba(82, 82, 91, 0.6)';
        ctx.lineWidth = 3;
        ctx.strokeRect(kx, floorY - 110, 130, 110);
        ctx.fillStyle = '#3b2416';
        ctx.fillRect(kx - 4, floorY - 62, 138, 9);
        for (let bar = 1; bar <= 4; bar++) {
          ctx.beginPath();
          ctx.moveTo(kx + bar * 26, floorY - 54);
          ctx.lineTo(kx + bar * 26, floorY);
          ctx.stroke();
        }
        // Hanging iron meat-chain + mounted brass barracks horn
        const sway = Math.sin(time * 2.1 + x * 0.02) * 5;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(kx + 65, 148);
        ctx.lineTo(kx + 65 + sway, floorY - 220);
        ctx.stroke();
      }
      ctx.fillStyle = '#110f0d';
      ctx.fillRect(0, 0, worldW, 146);
      ctx.fillStyle = '#473020';
      ctx.fillRect(0, 142, worldW, 10);
    } else if (rn === 4) {
      // STAGE 4: The Hanging Prisons & Captive Vaults — Massive Dark Prison Arches, Barred Dungeon Cells & Dense Hanging Iron Cages!
      for (let x = 160; x < worldW; x += 340) {
        // Heavy damp prison stone arch
        ctx.strokeStyle = 'rgba(42, 46, 52, 0.72)';
        ctx.lineWidth = 24;
        ctx.beginPath();
        ctx.moveTo(x - 108, floorY);
        ctx.lineTo(x - 108, 345);
        ctx.arc(x, 345, 108, Math.PI, 0);
        ctx.lineTo(x + 108, floorY);
        ctx.stroke();

        // Dark recessed barred prison cell behind arch
        ctx.fillStyle = 'rgba(7, 9, 13, 0.76)';
        ctx.fillRect(x - 86, floorY - 185, 172, 185);
        ctx.strokeStyle = 'rgba(71, 85, 105, 0.55)';
        ctx.lineWidth = 3.5;
        for (let b = -3; b <= 3; b++) {
          ctx.beginPath();
          ctx.moveTo(x + b * 24, floorY - 185);
          ctx.lineTo(x + b * 24, floorY);
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.moveTo(x - 86, floorY - 110);
        ctx.lineTo(x + 86, floorY - 110);
        ctx.stroke();

        // Twin Hanging Iron Prisoner Cages swaying from chains between every arch!
        for (let k = 0; k < 2; k++) {
          const cx = x + (k === 0 ? 158 : 212);
          const cageTop = k === 0 ? 320 : 390;
          const sway = Math.sin(time * (1.5 + k * 0.45) + x * 0.012 + k) * (8 + k * 2);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.52)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(cx, 148);
          ctx.lineTo(cx + sway, cageTop);
          ctx.stroke();
          ctx.fillStyle = 'rgba(10, 12, 18, 0.82)';
          ctx.fillRect(cx + sway - 20, cageTop, 40, 54);
          ctx.strokeRect(cx + sway - 20, cageTop, 40, 54);
          ctx.beginPath();
          ctx.moveTo(cx + sway - 7, cageTop);
          ctx.lineTo(cx + sway - 7, cageTop + 54);
          ctx.moveTo(cx + sway + 7, cageTop);
          ctx.lineTo(cx + sway + 7, cageTop + 54);
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#0c0d12';
      ctx.fillRect(0, 0, worldW, 148);
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 144, worldW, 10);
    } else {
      // STAGE 5: THE MACABRE RITUAL — Old God Sanctum! Bone Monoliths, Glowing Blood-Ritual Circle, Suspended Cages & Altar!
      const cx = worldW * 0.54;

      // Towering jagged obsidian & bone ritual monoliths framing the dark arena
      for (const offset of [-640, -340, 340, 640]) {
        const mx = cx + offset;
        ctx.fillStyle = 'rgba(14, 12, 18, 0.88)';
        ctx.beginPath();
        ctx.moveTo(mx - 42, floorY);
        ctx.lineTo(mx - 30, 150);
        ctx.lineTo(mx, 110);
        ctx.lineTo(mx + 30, 150);
        ctx.lineTo(mx + 42, floorY);
        ctx.closePath();
        ctx.fill();
        // Glowing blood-carved ritual glyph down each monolith
        const gPulse = 0.45 + Math.sin(time * 2.8 + offset * 0.01) * 0.3;
        ctx.strokeStyle = `rgba(220, 38, 38, ${gPulse})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(mx, 185);
        ctx.lineTo(mx, floorY - 60);
        ctx.stroke();
      }

      // Colossal Rotating Crimson-and-Void Old God Ritual Circle etched behind the altar!
      const circleY = floorY - 235;
      const rot = time * 0.25;
      const rPulse = 0.65 + Math.sin(time * 3.1) * 0.25;
      ctx.save();
      ctx.translate(cx, circleY);
      ctx.strokeStyle = `rgba(220, 38, 38, ${0.46 * rPulse})`;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 175, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = `rgba(74, 222, 128, ${0.26 * rPulse})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(0, 0, 138, 0, Math.PI * 2);
      ctx.stroke();
      // Rotating eldritch 6-point ritual star
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(185, 28, 28, ${0.42 * rPulse})`;
      ctx.lineWidth = 3;
      for (let k = 0; k < 2; k++) {
        ctx.beginPath();
        for (let v = 0; v < 3; v++) {
          const a = (v * Math.PI * 2) / 3 + k * Math.PI;
          const px = Math.cos(a) * 168;
          const py = Math.sin(a) * 168;
          if (v === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
      ctx.restore();

      // Suspended Sacrificial Iron Cages hanging over the ritual circle!
      for (const side of [-260, 260]) {
        const kx = cx + side;
        const sway = Math.sin(time * 1.4 + side) * 8;
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.5)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(kx, 120);
        ctx.lineTo(kx + sway, floorY - 270);
        ctx.stroke();
        ctx.fillStyle = 'rgba(10, 10, 14, 0.85)';
        ctx.fillRect(kx + sway - 22, floorY - 270, 44, 58);
        ctx.strokeRect(kx + sway - 22, floorY - 270, 44, 58);
        ctx.beginPath();
        ctx.moveTo(kx + sway - 8, floorY - 270);
        ctx.lineTo(kx + sway - 8, floorY - 212);
        ctx.moveTo(kx + sway + 8, floorY - 270);
        ctx.lineTo(kx + sway + 8, floorY - 212);
        ctx.stroke();
      }

      // Central Obsidian & Bone Ritual Altar + Flickering Blood-Candles
      ctx.fillStyle = 'rgba(20, 16, 24, 0.86)';
      ctx.fillRect(cx - 115, floorY - 58, 230, 58);
      ctx.fillStyle = 'rgba(153, 27, 27, 0.62)';
      ctx.fillRect(cx - 122, floorY - 64, 244, 8);
      for (let c = -90; c <= 90; c += 36) {
        ctx.fillStyle = '#e7e5e4';
        ctx.fillRect(cx + c - 3, floorY - 82, 6, 18);
        const cf = 0.7 + Math.sin(time * 9 + c) * 0.3;
        ctx.fillStyle = `rgba(255, 51, 75, ${cf})`;
        ctx.beginPath();
        ctx.arc(cx + c, floorY - 86, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pitch-dark oppressive cavern roof
      ctx.fillStyle = '#07060a';
      ctx.fillRect(0, 0, worldW, 128);
      ctx.fillStyle = '#450a0a';
      ctx.fillRect(0, 124, worldW, 6);
    }
    ctx.restore();
    return;
  }

  // =========================================================================
  // NOCTURNE CASTLE ARCHITECTURE (5 Unmistakably Distinct Rooms!)
  // =========================================================================
  if (rn === 1) {
    // ROOM 1: Outer Courtyard — OPEN AIR (NO ceiling!), Wrought-Iron Fence & Dead Courtyard Trees!
    for (let x = 80; x < worldW; x += 280) {
      // Stone courtyard fence pillar
      ctx.fillStyle = 'rgba(42, 54, 78, 0.72)';
      ctx.fillRect(x, floorY - 128, 22, 128);
      ctx.fillRect(x - 4, floorY - 134, 30, 8);
      // Wrought-iron fence spears between pillars
      ctx.fillStyle = 'rgba(24, 33, 52, 0.78)';
      ctx.fillRect(x + 22, floorY - 102, 258, 4);
      ctx.fillRect(x + 22, floorY - 32, 258, 4);
      for (let fx = x + 38; fx < x + 275; fx += 24) {
        ctx.fillRect(fx, floorY - 118, 3, 118);
      }
      // Bare gothic winter tree silhouette every other bay
      if ((x / 280) % 2 === 0) {
        const tx = x + 150;
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(tx, floorY);
        ctx.lineTo(tx - 6, floorY - 220);
        ctx.moveTo(tx - 4, floorY - 150);
        ctx.lineTo(tx - 65, floorY - 235);
        ctx.moveTo(tx - 4, floorY - 175);
        ctx.lineTo(tx + 58, floorY - 255);
        ctx.stroke();
      }
    }
  } else if (rn === 2) {
    // ROOM 2: Clockwork Belfry — Brass Iron Columns, Swinging Pendulums & Circular Clock Windows!
    for (let x = 150; x < worldW; x += 340) {
      ctx.fillStyle = theme.archColor;
      ctx.fillRect(x, 130, 34, worldH - 130);
      ctx.fillStyle = 'rgba(180, 122, 48, 0.35)';
      ctx.fillRect(x + 4, 130, 5, worldH - 130);

      // Swinging brass pendulum between columns
      const px = x + 170;
      const swing = Math.sin(time * 1.7 + x * 0.01) * 0.32;
      ctx.save();
      ctx.translate(px, 152);
      ctx.rotate(swing);
      ctx.strokeStyle = 'rgba(217, 155, 58, 0.45)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 290);
      ctx.stroke();
      ctx.fillStyle = 'rgba(217, 155, 58, 0.55)';
      ctx.beginPath();
      ctx.arc(0, 295, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Circular clock-face oculus behind
      ctx.strokeStyle = 'rgba(245, 158, 11, 0.28)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(px, 470, 52, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = '#1c1208';
    ctx.fillRect(0, 0, worldW, 148);
    ctx.fillStyle = '#8a6234';
    ctx.fillRect(0, 145, worldW, 7);
  } else if (rn === 3) {
    // ROOM 3: Hanging Nave — Tall Colorful Stained-Glass Lancet Windows & Hanging Chains!
    for (let x = 150; x < worldW; x += 320) {
      ctx.fillStyle = theme.archColor;
      ctx.fillRect(x, 125, 36, worldH - 125);

      const wx = x + 160;
      // Glowing stained-glass lancet window (sapphire -> violet -> gold gradient!)
      const winGrad = ctx.createLinearGradient(wx, 250, wx, 610);
      winGrad.addColorStop(0, 'rgba(96, 165, 250, 0.42)');
      winGrad.addColorStop(0.5, 'rgba(167, 139, 250, 0.38)');
      winGrad.addColorStop(1, 'rgba(245, 158, 11, 0.26)');
      ctx.fillStyle = winGrad;
      ctx.beginPath();
      ctx.moveTo(wx - 34, 610);
      ctx.lineTo(wx - 34, 330);
      ctx.quadraticCurveTo(wx, 240, wx + 34, 330);
      ctx.lineTo(wx + 34, 610);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.32)';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      // Window lead mullions
      ctx.beginPath();
      ctx.moveTo(wx, 275);
      ctx.lineTo(wx, 610);
      ctx.moveTo(wx - 34, 440);
      ctx.lineTo(wx + 34, 440);
      ctx.stroke();

      // Hanging cathedral iron chains
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.38)';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(x + 80, 150);
      ctx.lineTo(x + 80, 420);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    ctx.fillStyle = '#120a24';
    ctx.fillRect(0, 0, worldW, 148);
    ctx.fillStyle = '#6c4f9c';
    ctx.fillRect(0, 145, worldW, 7);
  } else if (rn === 4) {
    // ROOM 4: Crimson Sanctum — Rib-Vaulted Blood Pillars & Tall Velvet Crimson Banners!
    for (let x = 140; x < worldW; x += 300) {
      ctx.fillStyle = theme.archColor;
      ctx.fillRect(x, 130, 40, worldH - 130);

      // Tall royal crimson hanging tapestry banner with gold trim
      const bx = x + 150;
      const flutter = Math.sin(time * 2.2 + x * 0.02) * 5;
      ctx.fillStyle = 'rgba(153, 27, 46, 0.62)';
      ctx.beginPath();
      ctx.moveTo(bx - 28, 220);
      ctx.lineTo(bx + 28, 220);
      ctx.lineTo(bx + 28 + flutter, 515);
      ctx.lineTo(bx + flutter, 555);
      ctx.lineTo(bx - 28 + flutter, 515);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = 'rgba(229, 169, 60, 0.55)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    ctx.fillStyle = '#1f070e';
    ctx.fillRect(0, 0, worldW, 148);
    ctx.fillStyle = '#9e2640';
    ctx.fillRect(0, 145, worldW, 7);
  } else {
    // ROOM 5: Throne of Nocturne — Grand Crimson Carpet, Marble Colonnade & Sovereign Throne!
    const cx = worldW * 0.52;
    // Marble columns framing throne hall
    for (const dx of [-460, -240, 240, 460]) {
      ctx.fillStyle = 'rgba(74, 22, 36, 0.72)';
      ctx.fillRect(cx + dx - 22, 145, 44, floorY - 145);
      ctx.fillStyle = 'rgba(229, 169, 60, 0.45)';
      ctx.fillRect(cx + dx - 26, 152, 52, 8);
      ctx.fillRect(cx + dx - 26, floorY - 14, 52, 14);
    }
    // Towering Gothic Sovereign Throne in center background
    ctx.fillStyle = '#240b14';
    ctx.fillRect(cx - 58, floorY - 210, 116, 210);
    ctx.beginPath();
    ctx.moveTo(cx - 64, floorY - 210);
    ctx.lineTo(cx, floorY - 305);
    ctx.lineTo(cx + 64, floorY - 210);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#e5a93c';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    // Ruby velvet cushion back
    ctx.fillStyle = '#991b2e';
    ctx.fillRect(cx - 34, floorY - 190, 68, 130);

    ctx.fillStyle = '#1c040a';
    ctx.fillRect(0, 0, worldW, 145);
    ctx.fillStyle = '#c82333';
    ctx.fillRect(0, 145, worldW, 7);
  }

  ctx.restore();
}

function drawCampCastleSilhouette(
  ctx: CanvasRenderingContext2D,
  camX: number,
  viewportW: number,
  viewportH: number
): void {
  const shift = -(camX - 500) * 0.08;
  const base = viewportH * 0.78;
  const cx = viewportW * 0.56 + shift;

  ctx.save();

  // Distant mountain crags
  ctx.fillStyle = '#0c101b';
  ctx.beginPath();
  ctx.moveTo(0, viewportH);
  ctx.lineTo(0, base - 45);
  ctx.lineTo(viewportW * 0.22, base - 115);
  ctx.lineTo(viewportW * 0.45, base - 65);
  ctx.lineTo(viewportW * 0.72, base - 135);
  ctx.lineTo(viewportW, base - 70);
  ctx.lineTo(viewportW, viewportH);
  ctx.closePath();
  ctx.fill();

  // Towering Nocturne Castle Silhouette looming right behind the camp!
  ctx.fillStyle = '#111524';
  ctx.fillRect(cx - 210, base - 160, 420, 190);
  ctx.fillRect(cx - 65, base - 275, 130, 290);
  ctx.beginPath();
  ctx.moveTo(cx - 75, base - 275);
  ctx.lineTo(cx, base - 360);
  ctx.lineTo(cx + 75, base - 275);
  ctx.closePath();
  ctx.fill();

  const spires = [
    { dx: -175, w: 54, h: 235, tip: 75 },
    { dx: -105, w: 40, h: 205, tip: 55 },
    { dx: 105, w: 40, h: 215, tip: 55 },
    { dx: 175, w: 58, h: 250, tip: 80 },
  ];
  for (const s of spires) {
    ctx.fillRect(cx + s.dx - s.w / 2, base - s.h, s.w, s.h + 40);
    ctx.beginPath();
    ctx.moveTo(cx + s.dx - s.w / 2 - 6, base - s.h);
    ctx.lineTo(cx + s.dx, base - s.h - s.tip);
    ctx.lineTo(cx + s.dx + s.w / 2 + 6, base - s.h);
    ctx.closePath();
    ctx.fill();
  }

  ctx.fillStyle = 'rgba(220, 38, 38, 0.52)';
  for (const wx of [-175, -35, 0, 35, 175]) {
    ctx.fillRect(cx + wx - 4, base - 195, 8, 22);
  }
  ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
  ctx.fillRect(cx - 5, base - 255, 10, 28);

  ctx.fillStyle = '#14192b';
  for (let bx = cx - 210; bx < cx + 210; bx += 22) {
    ctx.fillRect(bx, base - 172, 12, 14);
  }

  ctx.restore();
}

function drawCampScenery(ctx: CanvasRenderingContext2D, floorY: number): void {
  ctx.save();

  // ZONE A: Small Mountain craggy peak backdrop behind the stepped western ledges
  ctx.fillStyle = '#121622';
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(0, floorY - 310);
  ctx.lineTo(125, floorY - 375);
  ctx.lineTo(255, floorY - 295);
  ctx.lineTo(390, floorY - 210);
  ctx.lineTo(480, floorY);
  ctx.closePath();
  ctx.fill();
  // Mountain ridge highlights
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, floorY - 310);
  ctx.lineTo(125, floorY - 375);
  ctx.lineTo(255, floorY - 295);
  ctx.lineTo(390, floorY - 210);
  ctx.stroke();

  // Stone shrine lantern atop the Monk's Mountain Summit (y = 615)
  ctx.fillStyle = '#2b3040';
  ctx.fillRect(66, 582, 16, 33);
  ctx.fillRect(60, 576, 28, 7);
  ctx.fillStyle = 'rgba(251, 191, 36, 0.78)';
  ctx.fillRect(70, 586, 8, 10);
  ctx.fillStyle = '#3b4257';
  ctx.beginPath();
  ctx.moveTo(56, 576);
  ctx.lineTo(74, 562);
  ctx.lineTo(92, 576);
  ctx.closePath();
  ctx.fill();

  // Scrapyard Stash & Glowing Lime Lantern framing the Junky Thief on the Foothill ledge (x = 340..460, y = 785)
  ctx.fillStyle = '#452c1e';
  ctx.fillRect(350, 761, 24, 24);
  ctx.strokeStyle = '#784e30';
  ctx.lineWidth = 1.4;
  ctx.strokeRect(350, 761, 24, 24);
  ctx.beginPath();
  ctx.moveTo(350, 761);
  ctx.lineTo(374, 785);
  ctx.stroke();
  // Rusty gear wheel leaning on crate
  ctx.strokeStyle = '#d97706';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(379, 777, 7, 0, Math.PI * 2);
  ctx.stroke();
  // Crooked scrap signpost + glowing acid-lime lantern on right edge of foothill
  ctx.fillStyle = '#3f3f46';
  ctx.fillRect(436, 738, 4, 47);
  ctx.fillRect(424, 740, 16, 3);
  const scrapGlow = ctx.createRadialGradient(426, 750, 1, 426, 750, 26);
  scrapGlow.addColorStop(0, 'rgba(163, 230, 53, 0.55)');
  scrapGlow.addColorStop(1, 'rgba(163, 230, 53, 0)');
  ctx.fillStyle = scrapGlow;
  ctx.beginPath();
  ctx.arc(426, 750, 26, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#bef264';
  ctx.fillRect(423, 745, 6, 9);
  ctx.strokeStyle = '#65a30d';
  ctx.lineWidth = 1;
  ctx.strokeRect(423, 745, 6, 9);

  // ZONE B: Hunter's dark gothic canvas tent & log benches framing the Campfire Hearth (CAMP_FIRE_X = 685)
  ctx.fillStyle = '#1b1721';
  ctx.beginPath();
  ctx.moveTo(468, floorY);
  ctx.lineTo(548, floorY - 118);
  ctx.lineTo(628, floorY);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#3c303a';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#0c0a10';
  ctx.beginPath();
  ctx.moveTo(524, floorY);
  ctx.lineTo(548, floorY - 74);
  ctx.lineTo(572, floorY);
  ctx.closePath();
  ctx.fill();

  // Cozy timber log benches flanking the campfire
  ctx.fillStyle = '#3b2518';
  ctx.fillRect(605, floorY - 10, 44, 10);
  ctx.fillRect(722, floorY - 10, 44, 10);
  ctx.fillStyle = '#5c3b28';
  ctx.fillRect(607, floorY - 10, 40, 3);
  ctx.fillRect(724, floorY - 10, 40, 3);

  // Festive hanging lantern string beneath the Minstrel's elevated stage rafter (x = 580..790, y = 745)
  ctx.strokeStyle = 'rgba(229, 169, 60, 0.35)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(585, 763);
  ctx.quadraticCurveTo(685, 786, 785, 763);
  ctx.stroke();
  for (const lx of [618, 662, 708, 752]) {
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(lx, 774, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // ZONE C: Arcane Rune Arch behind Wizard's terrace (x = 1035, y = 760) & Crystal Spires on Prism Striker's ledge (x = 1175, y = 665)
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(1035, 718, 36, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(96, 165, 250, 0.25)';
  ctx.beginPath();
  ctx.arc(1035, 718, 25, 0, Math.PI * 2);
  ctx.stroke();

  // Glowing crystal cluster framing Prism Striker's upper Crystal Spire ledge (y = 665)
  const crystals = [
    { x: 1110, h: 46, w: 12, col: '#22d3ee' },
    { x: 1124, h: 30, w: 9, col: '#67e8f9' },
    { x: 1232, h: 52, w: 13, col: '#38bdf8' },
    { x: 1244, h: 32, w: 9, col: '#a855f7' },
  ];
  for (const cr of crystals) {
    ctx.fillStyle = cr.col;
    ctx.globalAlpha = 0.42;
    ctx.beginPath();
    ctx.moveTo(cr.x - cr.w / 2, 665);
    ctx.lineTo(cr.x, 665 - cr.h);
    ctx.lineTo(cr.x + cr.w / 2, 665);
    ctx.closePath();
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // ZONE D: Lantern Pavilion crimson-gold banners flanking the Blade-Dancer's bridge (x = 1295..1475, y = 735)
  for (const bx of [1306, 1464]) {
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(bx - 6, 753, 12, 42);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(bx - 6, 753, 12, 3);
    ctx.beginPath();
    ctx.moveTo(bx - 6, 795);
    ctx.lineTo(bx, 807);
    ctx.lineTo(bx + 6, 795);
    ctx.closePath();
    ctx.fill();
  }

  // Gothic pines framing the open glades between zones
  const trees = [472, 918, 1230, 1432];
  for (const tx of trees) {
    ctx.fillStyle = '#111420';
    ctx.fillRect(tx - 6, floorY - 180, 12, 180);
    ctx.beginPath();
    ctx.moveTo(tx - 44, floorY - 70);
    ctx.lineTo(tx, floorY - 215);
    ctx.lineTo(tx + 44, floorY - 70);
    ctx.closePath();
    ctx.fill();
  }

  // ZONE E: Imposing Castle Gate Bastion & Battlements on the far right (x = 1555..1840)
  ctx.fillStyle = '#1a1e2b';
  ctx.fillRect(1555, floorY - 260, 285, 260);
  ctx.fillStyle = '#2d3347';
  ctx.fillRect(1550, floorY - 268, 295, 10);
  for (let bx = 1558; bx < 1835; bx += 34) {
    ctx.fillRect(bx, floorY - 286, 20, 18);
  }

  // Subtle grounded camp section labels etched softly above landmarks
  ctx.font = '600 10px "Cinzel", serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = 'rgba(229, 169, 60, 0.58)';
  ctx.fillText('MOUNTAIN SUMMIT', 140, 526);
  ctx.fillText('SCRAP FOOTHILL · THIEF', 400, 722);
  ctx.fillText('CAMPFIRE · HEARTH', CAMP_FIRE_X, floorY - 82);
  ctx.fillText('ARCANE TERRACE & ARMORY', 1035, floorY - 72);
  ctx.fillText('CRAFTING FORGE', 1325, floorY - 72);
  ctx.fillText('LORE ALTAR', 1500, floorY - 82);
  ctx.fillText('CHOOSE RAID GATE', 1640, floorY - 180);

  ctx.restore();
}

function drawSlumberingSarcophagus(ctx: CanvasRenderingContext2D, x: number, floorY: number, time: number): void {
  ctx.save();
  // Heavy carved granite tomb chest
  ctx.fillStyle = '#242c3a';
  ctx.fillRect(x - 42, floorY - 30, 84, 30);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 2;
  ctx.strokeRect(x - 42, floorY - 30, 84, 30);
  // Slid-open angled stone tomb lid revealing dark slumbering hollow
  ctx.save();
  ctx.translate(x + 12, floorY - 32);
  ctx.rotate(0.18);
  ctx.fillStyle = '#334155';
  ctx.fillRect(-38, -8, 76, 10);
  ctx.fillStyle = '#64748b';
  ctx.fillRect(-34, -6, 68, 3);
  ctx.restore();
  // Ancient teal-violet awakening runes + drifting cold mist seeping out of the open tomb
  const pulse = 0.48 + Math.sin(time * 2.8 + x * 0.02) * 0.28;
  ctx.fillStyle = `rgba(94, 234, 212, ${pulse})`;
  ctx.fillRect(x - 24, floorY - 19, 10, 3);
  ctx.fillRect(x - 5, floorY - 19, 10, 3);
  ctx.fillRect(x + 14, floorY - 19, 10, 3);
  for (let i = 0; i < 4; i++) {
    const cy = (time * 0.35 + i * 0.25) % 1;
    const mx = x - 22 + i * 14 + Math.sin(time * 2.2 + i) * 5;
    const my = floorY - 32 - cy * 36;
    ctx.fillStyle = `rgba(148, 226, 213, ${(1 - cy) * 0.32})`;
    ctx.beginPath();
    ctx.arc(mx, my, 7 + cy * 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawCultistOfferingAltar(ctx: CanvasRenderingContext2D, x: number, floorY: number, time: number): void {
  ctx.save();
  // Central obsidian offering pedestal & skull-rimmed soul brazier
  ctx.fillStyle = '#1b1129';
  ctx.fillRect(x - 26, floorY - 38, 52, 38);
  ctx.fillStyle = '#4c1d95';
  ctx.fillRect(x - 32, floorY - 43, 64, 7);
  // Glowing violet-teal offering flame rising toward the Lich
  const flamePulse = 0.72 + Math.sin(time * 6 + x * 0.03) * 0.22;
  const g = ctx.createRadialGradient(x, floorY - 56, 4, x, floorY - 56, 44);
  g.addColorStop(0, `rgba(94, 234, 212, ${flamePulse * 0.85})`);
  g.addColorStop(0.5, `rgba(168, 85, 247, ${flamePulse * 0.42})`);
  g.addColorStop(1, 'rgba(88, 28, 135, 0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, floorY - 56, 44, 0, Math.PI * 2);
  ctx.fill();
  // Rising harvested soul sparks spiraling upward from altar
  for (let s = 0; s < 5; s++) {
    const cy = (time * 0.55 + s * 0.2) % 1;
    const sx = x + Math.sin(time * 4 + s * 1.4) * 14;
    const sy = floorY - 46 - cy * 120;
    ctx.fillStyle = s % 2 === 0
      ? `rgba(192, 132, 252, ${(1 - cy) * 0.8})`
      : `rgba(94, 234, 212, ${(1 - cy) * 0.75})`;
    ctx.beginPath();
    ctx.arc(sx, sy, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  // Two kneeling hooded cultists offering soul-chalices on left & right!
  for (const dir of [-1, 1] as const) {
    const cx = x + dir * 56;
    const bow = Math.sin(time * 2.6 + dir) * 3;
    ctx.fillStyle = '#120a1f';
    // Kneeling robe silhouette
    ctx.beginPath();
    ctx.moveTo(cx - 14, floorY);
    ctx.lineTo(cx - 10, floorY - 34 + bow);
    ctx.lineTo(cx + 10, floorY - 34 + bow);
    ctx.lineTo(cx + 16, floorY);
    ctx.closePath();
    ctx.fill();
    // Pointed cultist hood
    ctx.beginPath();
    ctx.moveTo(cx - 9, floorY - 32 + bow);
    ctx.lineTo(cx - dir * 3, floorY - 52 + bow);
    ctx.lineTo(cx + 9, floorY - 32 + bow);
    ctx.closePath();
    ctx.fill();
    // Outstretched offering arm + glowing violet chalice facing the altar
    ctx.strokeStyle = '#3b1d5e';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx, floorY - 28 + bow);
    ctx.lineTo(cx - dir * 20, floorY - 36 + bow * 0.5);
    ctx.stroke();
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.arc(cx - dir * 22, floorY - 39 + bow * 0.5, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawThrillerCryptEasterEgg(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  floorY: number,
  time: number,
  playerX: number,
  playerY: number
): void {
  // SECRET EASTER EGG inside Stage 1 Hidden Crypt: The King of Crypts & 4 Synchronized Zombies doing Thriller + Moonwalk!
  ctx.save();
  const cycle = time % 6.0;
  const beat = Math.sin(time * 7.6);
  const halfBeat = Math.sin(time * 3.8);
  const isClawLean = cycle < 1.8;
  const isShimmy = cycle >= 1.8 && cycle < 3.4;
  const isMoonwalk = cycle >= 3.4 && cycle < 5.0;
  const isFreeze = cycle >= 5.0;

  // Descending silver-violet disco moonbeam spotlight inside the hidden crypt
  const beam = ctx.createLinearGradient(centerX, floorY - 135, centerX, floorY);
  beam.addColorStop(0, 'rgba(192, 132, 252, 0.22)');
  beam.addColorStop(0.55, 'rgba(226, 232, 240, 0.14)');
  beam.addColorStop(1, 'rgba(56, 189, 248, 0.24)');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(centerX - 65, floorY - 132);
  ctx.lineTo(centerX + 65, floorY - 132);
  ctx.lineTo(centerX + 185, floorY);
  ctx.lineTo(centerX - 185, floorY);
  ctx.closePath();
  ctx.fill();

  // Checkered crypt dance-floor strip
  for (let i = -8; i < 8; i++) {
    ctx.fillStyle = (i + Math.floor(time * 2)) % 2 === 0
      ? 'rgba(168, 85, 247, 0.36)'
      : 'rgba(226, 232, 240, 0.24)';
    ctx.fillRect(centerX + i * 22, floorY - 4, 22, 4);
  }

  // Helper: Draw a synchronized Thriller Backup Zombie
  const drawZombie = (zx: number, phaseOffset: number) => {
    ctx.save();
    const lean = isClawLean ? halfBeat * 0.26 : isShimmy ? beat * 0.12 : isFreeze ? 0.16 : Math.sin(time * 7.6 + phaseOffset) * 0.08;
    const bounce = Math.abs(beat) * 3.2;
    ctx.translate(zx, floorY - bounce);
    ctx.rotate(lean);
    // Shuffling zombie legs
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    const step = Math.sin(time * 7.6 + phaseOffset) * 5;
    ctx.beginPath();
    ctx.moveTo(-4, -18);
    ctx.lineTo(-6 + step, 0);
    ctx.moveTo(4, -18);
    ctx.lineTo(6 - step, 0);
    ctx.stroke();
    // Tattered burial coat torso
    ctx.fillStyle = '#3f524c';
    ctx.fillRect(-8, -38, 16, 21);
    // Exposed pale rib lines
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(-5, -33, 10, 2);
    ctx.fillRect(-5, -28, 10, 2);
    // Zombie head + glowing teal eyes
    ctx.fillStyle = '#8fa399';
    ctx.beginPath();
    ctx.arc(0, -45, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#5eead4';
    ctx.fillRect(-3.5, -46.5, 2.2, 2.2);
    ctx.fillRect(1.5, -46.5, 2.2, 2.2);
    // Iconic bent Thriller zombie claw arms!
    ctx.strokeStyle = '#8fa399';
    ctx.lineWidth = 3.2;
    const armLift = isClawLean ? -12 : isShimmy ? beat * 5 : isFreeze ? -14 : -6;
    ctx.beginPath();
    ctx.moveTo(-7, -34);
    ctx.lineTo(-16, -30 + armLift * 0.5);
    ctx.lineTo(-12, -39 + armLift);
    ctx.moveTo(7, -34);
    ctx.lineTo(16, -30 + armLift * 0.5);
    ctx.lineTo(12, -39 + armLift);
    ctx.stroke();
    ctx.restore();
  };

  for (const [idx, ox] of ([-126, -72, 72, 126] as const).entries()) {
    drawZombie(centerX + ox, idx * 0.6);
  }

  // CENTER STAR: THE KING OF CRYPTS (Red-and-black V-jacket, tilted fedora, white socks & single sparkling white glove!)
  let kingX = centerX;
  if (isMoonwalk) {
    // Smooth backward moonwalk glide across the crypt floor!
    const mwT = (cycle - 3.4) / 1.6;
    kingX = centerX + Math.sin(mwT * Math.PI * 2) * 34;
  }
  ctx.save();
  const kingLean = isClawLean ? halfBeat * 0.24 : isFreeze ? -0.22 : isMoonwalk ? 0.14 : beat * 0.08;
  const kingBounce = isMoonwalk ? 0 : Math.abs(beat) * 3.5;
  ctx.translate(kingX, floorY - kingBounce);
  ctx.rotate(kingLean);

  // Slim black trousers + iconic white socks + loafers (animated moonwalk heel-toe slide!)
  const stride = isMoonwalk ? Math.sin(time * 15) * 9 : Math.sin(time * 7.6) * 5;
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4.2;
  ctx.beginPath();
  ctx.moveTo(-4, -22);
  ctx.lineTo(-5 + stride, -4);
  ctx.moveTo(4, -22);
  ctx.lineTo(5 - stride, -4);
  ctx.stroke();
  // Bright white socks!
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-7 + stride, -6, 4.5, 4);
  ctx.fillRect(3 - stride, -6, 4.5, 4);
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-8 + stride, -2.5, 6.5, 2.5);
  ctx.fillRect(2 - stride, -2.5, 6.5, 2.5);

  // Iconic Red Thriller Leather Jacket with Black V-Stripes
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(-9.5, -43, 19, 22);
  ctx.strokeStyle = '#09090b';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-8, -42);
  ctx.lineTo(0, -25);
  ctx.lineTo(8, -42);
  ctx.stroke();

  // Head & Tilted Black Fedora with White Hatband
  ctx.fillStyle = '#e2cbb5';
  ctx.beginPath();
  ctx.arc(0, -50, 6.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.translate(0, -55);
  ctx.rotate(-0.18);
  ctx.fillStyle = '#09090b';
  ctx.fillRect(-13, -1, 26, 3);
  ctx.fillRect(-8, -9, 16, 9);
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(-8, -3, 16, 2);
  ctx.restore();

  // Arms + Sparkling Single White Glove!
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 3.6;
  if (isFreeze) {
    // Hat-tip + skyward white-glove pose!
    ctx.beginPath();
    ctx.moveTo(-8, -39);
    ctx.lineTo(-10, -54);
    ctx.moveTo(8, -39);
    ctx.lineTo(18, -56);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(18.5, -57.5, 3.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (isMoonwalk) {
    // Cool smooth moonwalk glide arms
    ctx.beginPath();
    ctx.moveTo(-8, -39);
    ctx.lineTo(-14, -27);
    ctx.moveTo(8, -39);
    ctx.lineTo(15, -31);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(16, -31, 3.2, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const lift = isClawLean ? -13 : beat * 5;
    ctx.beginPath();
    ctx.moveTo(-8, -39);
    ctx.lineTo(-17, -33 + lift * 0.5);
    ctx.lineTo(-13, -43 + lift);
    ctx.moveTo(8, -39);
    ctx.lineTo(17, -33 + lift * 0.5);
    ctx.lineTo(13, -43 + lift);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(13.5, -43.5 + lift, 3.3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Moonwalk floor sparkle trail!
  if (isMoonwalk) {
    for (let s = 0; s < 4; s++) {
      const sx = kingX + (s - 1.5) * 14;
      ctx.fillStyle = `rgba(248, 250, 252, ${0.45 + Math.sin(time * 18 + s) * 0.35})`;
      ctx.fillRect(sx, floorY - 3, 3, 3);
    }
  }

  // Floating musical notes drifting up through the crypt spotlight
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  for (let n = 0; n < 4; n++) {
    const ny = (time * 0.45 + n * 0.25) % 1;
    const nx = centerX - 90 + n * 60 + Math.sin(time * 3 + n) * 10;
    ctx.fillStyle = n % 2 === 0
      ? `rgba(244, 114, 182, ${(1 - ny) * 0.9})`
      : `rgba(94, 234, 212, ${(1 - ny) * 0.9})`;
    ctx.fillText(n % 2 === 0 ? '♪' : '♫', nx, floorY - 58 - ny * 62);
  }

  // Show playful secret discovery caption when player drops down into the hidden crypt!
  const insideCrypt = playerY > floorY - 128 && playerX > centerX - 390 && playerX < centerX + 390;
  if (insideCrypt) {
    ctx.font = '700 10.5px "JetBrains Mono", monospace';
    ctx.fillStyle = 'rgba(240, 171, 252, 0.92)';
    ctx.strokeStyle = 'rgba(9, 10, 20, 0.9)';
    ctx.lineWidth = 3;
    const tag = '♪ MIDNIGHT THRILLER CRYPT · SECRET EASTER EGG ♪';
    ctx.strokeText(tag, centerX, floorY - 108);
    ctx.fillText(tag, centerX, floorY - 108);
  }
  ctx.restore();
}

function drawNecropolisWorldSetpieces(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number,
  playerX: number,
  playerY: number
): void {
  const rn = stage.roomNumber || 1;
  const f = stage.floorY;
  if (rn === 1) {
    // Awakening open stone sarcophagi along the moonlit graveyard
    drawSlumberingSarcophagus(ctx, 730, f, time);
    drawSlumberingSarcophagus(ctx, 1510, f - 50, time);
    drawSlumberingSarcophagus(ctx, 2740, f, time);
    drawSlumberingSarcophagus(ctx, 3440, f, time);
    // Secret Thriller Zombie Dance Easter Egg inside Hidden Crypt nec1 (startX: 2420..3140, tunnelFloorY = floorY + 148)
    drawThrillerCryptEasterEgg(ctx, 2780, f + 148, time, playerX, playerY);
  } else if (rn === 2) {
    drawSlumberingSarcophagus(ctx, 510, f, time);
    drawSlumberingSarcophagus(ctx, 1940, f, time);
    drawSlumberingSarcophagus(ctx, 3140, f - 65, time);
    drawSlumberingSarcophagus(ctx, 3680, f - 65, time);
  } else if (rn === 3) {
    // Hooded Lich-Cultists performing dark soul offerings in the Sunken Catacombs!
    drawCultistOfferingAltar(ctx, 640, f, time);
    drawCultistOfferingAltar(ctx, 3190, f, time);
    drawCultistOfferingAltar(ctx, 3680, f, time);
  } else if (rn === 4) {
    // Ancient Slumber Sarcophagi + Royal Cultist Offering Shrines
    drawSlumberingSarcophagus(ctx, 640, f, time);
    drawCultistOfferingAltar(ctx, 1620, f - 55, time);
    drawSlumberingSarcophagus(ctx, 2810, f, time);
    drawCultistOfferingAltar(ctx, 3490, f, time);
  } else if (rn === 5) {
    // Vespera's Arch-Lich Sanctum: Flanking Cultist Offering Altars fueling the Lich!
    drawCultistOfferingAltar(ctx, 620, f, time);
    drawCultistOfferingAltar(ctx, 1230, f, time);
    drawCultistOfferingAltar(ctx, 1840, f, time);
  }
}

function drawLavaWaterfall(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  bottomY: number,
  width: number,
  time: number
): void {
  const h = Math.max(40, bottomY - topY);
  const pulse = 0.78 + Math.sin(time * 5.2 + x * 0.015) * 0.2;
  ctx.save();
  // Soft molten outer glow
  const glow = ctx.createLinearGradient(x - width, topY, x + width * 2, topY);
  glow.addColorStop(0, 'rgba(234, 88, 12, 0)');
  glow.addColorStop(0.5, `rgba(249, 115, 22, ${0.32 * pulse})`);
  glow.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - width, topY, width * 3, h);

  // Main pouring lava column
  const colG = ctx.createLinearGradient(x, topY, x, bottomY);
  colG.addColorStop(0, '#fef08a');
  colG.addColorStop(0.28, '#f97316');
  colG.addColorStop(0.78, '#dc2626');
  colG.addColorStop(1, '#fb923c');
  ctx.fillStyle = colG;
  ctx.globalAlpha = 0.82;
  ctx.fillRect(x, topY, width, h);

  // Animated rushing white-hot molten streaks falling downward
  ctx.fillStyle = 'rgba(254, 249, 195, 0.75)';
  const streakOffset = (time * 185) % 90;
  for (let sy = topY - 90 + streakOffset; sy < bottomY; sy += 90) {
    const clampedTop = Math.max(topY, sy);
    const clampedBot = Math.min(bottomY, sy + 42);
    if (clampedBot > clampedTop) {
      ctx.fillRect(x + width * 0.28, clampedTop, width * 0.22, clampedBot - clampedTop);
      ctx.fillRect(x + width * 0.62, clampedTop + 14, width * 0.14, Math.max(0, clampedBot - clampedTop - 14));
    }
  }

  // Splashing incandescent magma foam & sparks at bottom basin
  const splashR = width * (0.95 + Math.sin(time * 7 + x) * 0.14);
  const spG = ctx.createRadialGradient(x + width * 0.5, bottomY, 4, x + width * 0.5, bottomY, splashR * 1.4);
  spG.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
  spG.addColorStop(0.55, 'rgba(249, 115, 22, 0.55)');
  spG.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = spG;
  ctx.beginPath();
  ctx.ellipse(x + width * 0.5, bottomY, splashR * 1.4, splashR * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawMoltenLavaSea(
  ctx: CanvasRenderingContext2D,
  startX: number,
  endX: number,
  surfaceY: number,
  bottomY: number,
  time: number
): void {
  const span = endX - startX;
  if (span <= 0) return;
  ctx.save();
  // Rising molten heat aura above the lava sea
  const haze = ctx.createLinearGradient(0, surfaceY - 120, 0, surfaceY + 8);
  haze.addColorStop(0, 'rgba(249, 115, 22, 0)');
  haze.addColorStop(1, 'rgba(234, 88, 12, 0.36)');
  ctx.fillStyle = haze;
  ctx.fillRect(startX, surfaceY - 120, span, 128);

  // Rippling churning molten sea body
  const lavaG = ctx.createLinearGradient(0, surfaceY, 0, bottomY);
  lavaG.addColorStop(0, '#fde047');
  lavaG.addColorStop(0.14, '#f97316');
  lavaG.addColorStop(0.55, '#dc2626');
  lavaG.addColorStop(1, '#7f1d1d');
  ctx.fillStyle = lavaG;
  ctx.beginPath();
  ctx.moveTo(startX, bottomY);
  for (let x = startX; x <= endX; x += 36) {
    const wave = Math.sin(time * 3.8 + x * 0.018) * 6 + Math.cos(time * 6.2 + x * 0.04) * 3;
    ctx.lineTo(x, surfaceY + wave);
  }
  ctx.lineTo(endX, bottomY);
  ctx.closePath();
  ctx.fill();

  // Bright incandescent molten crest line
  ctx.strokeStyle = 'rgba(254, 249, 195, 0.85)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  for (let x = startX; x <= endX; x += 36) {
    const wave = Math.sin(time * 3.8 + x * 0.018) * 6 + Math.cos(time * 6.2 + x * 0.04) * 3;
    if (x === startX) ctx.moveTo(x, surfaceY + wave);
    else ctx.lineTo(x, surfaceY + wave);
  }
  ctx.stroke();

  // Churning bubbles & intermittent fiery lava geyser splashes
  for (let bx = startX + 75; bx < endX - 60; bx += 135) {
    const cycle = (time * 0.9 + bx * 0.013) % 1;
    const r = 4 + Math.sin(cycle * Math.PI) * 9;
    ctx.fillStyle = `rgba(254, 240, 138, ${(1 - cycle) * 0.85})`;
    ctx.beginPath();
    ctx.arc(bx, surfaceY - cycle * 12, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawVolcanicCorePylon(
  ctx: CanvasRenderingContext2D,
  x: number,
  floorY: number,
  time: number
): void {
  const pulse = 0.72 + Math.sin(time * 4.2 + x * 0.02) * 0.25;
  ctx.save();
  // Cracked jagged basalt core crystal spire rising behind the arena
  const glow = ctx.createRadialGradient(x, floorY - 125, 10, x, floorY - 125, 115);
  glow.addColorStop(0, `rgba(254, 240, 138, ${0.42 * pulse})`);
  glow.addColorStop(0.5, `rgba(249, 115, 22, ${0.26 * pulse})`);
  glow.addColorStop(1, 'rgba(220, 38, 38, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, floorY - 125, 115, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#1e100d';
  ctx.beginPath();
  ctx.moveTo(x - 34, floorY);
  ctx.lineTo(x - 22, floorY - 190);
  ctx.lineTo(x, floorY - 245);
  ctx.lineTo(x + 24, floorY - 185);
  ctx.lineTo(x + 34, floorY);
  ctx.closePath();
  ctx.fill();

  // Glowing molten fissure core running up the basalt spire
  ctx.strokeStyle = `rgba(253, 224, 71, ${0.82 * pulse})`;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, floorY - 8);
  ctx.lineTo(x - 6, floorY - 82);
  ctx.lineTo(x + 7, floorY - 155);
  ctx.lineTo(x, floorY - 225);
  ctx.stroke();
  ctx.restore();
}

function drawBrimstoneWorldSetpieces(
  ctx: CanvasRenderingContext2D,
  stage: StageDef,
  time: number
): void {
  const rn = stage.roomNumber || 1;
  const f = stage.floorY;
  const bottomY = stage.worldHeight + 40;

  if (rn === 1) {
    // Stage 1 · Crater Rim: Lava cascades spilling down outer volcanic cliffs + glowing fissure pools
    drawLavaWaterfall(ctx, 1045, 150, f + 45, 42, time);
    drawLavaWaterfall(ctx, 2190, 150, f + 45, 48, time);
    drawLavaWaterfall(ctx, 3975, 150, f + 45, 44, time);
    drawMoltenLavaSea(ctx, 1015, 1155, f + 38, bottomY, time);
    drawMoltenLavaSea(ctx, 2125, 2355, f + 38, bottomY, time);
    drawMoltenLavaSea(ctx, 3935, 4075, f + 38, bottomY, time);
  } else if (rn === 2) {
    // Stage 2 · Magma Cataracts: Massive roaring lava waterfalls plunging 1000px down the volcanic shaft!
    drawLavaWaterfall(ctx, 885, 148, f + 60, 58, time);
    drawLavaWaterfall(ctx, 1265, 148, f + 60, 64, time);
    drawLavaWaterfall(ctx, 2995, 148, f + 60, 54, time);
    drawLavaWaterfall(ctx, 4110, 148, f + 60, 56, time);
    drawMoltenLavaSea(ctx, 855, 1405, f + 42, bottomY, time);
    drawMoltenLavaSea(ctx, 2975, 3115, f + 42, bottomY, time);
    drawMoltenLavaSea(ctx, 4085, 4225, f + 42, bottomY, time);
  } else if (rn === 3) {
    // Stage 3 · The Molten Sea Crossing: Huge 1840px churning molten lava sea + twin background cascades!
    drawLavaWaterfall(ctx, 1390, 148, f + 30, 56, time);
    drawLavaWaterfall(ctx, 1920, 148, f + 30, 66, time);
    drawLavaWaterfall(ctx, 2475, 148, f + 30, 58, time);
    drawMoltenLavaSea(ctx, 1110, 2970, f + 24, bottomY, time);
    drawMoltenLavaSea(ctx, 4105, 4245, f + 38, bottomY, time);
  } else if (rn === 4) {
    // Stage 4 · Mantle Chambers: Pressurized magma falls + glowing core-vein crystal pylons!
    drawLavaWaterfall(ctx, 1005, 148, f + 50, 52, time);
    drawLavaWaterfall(ctx, 2220, 148, f + 50, 60, time);
    drawLavaWaterfall(ctx, 4185, 148, f + 50, 56, time);
    drawVolcanicCorePylon(ctx, 1650, f - 60, time);
    drawVolcanicCorePylon(ctx, 3020, f, time);
    drawVolcanicCorePylon(ctx, 3840, f, time);
    drawMoltenLavaSea(ctx, 975, 1110, f + 36, bottomY, time);
    drawMoltenLavaSea(ctx, 2190, 2325, f + 36, bottomY, time);
    drawMoltenLavaSea(ctx, 4155, 4295, f + 36, bottomY, time);
  } else if (rn === 5) {
    // Stage 5 · THE MOLTEN CORE: Giant volcanic lava falls, blazing Core Crystal Pylons & surrounding Molten Lava Sea!
    drawLavaWaterfall(ctx, 260, 64, f + 12, 54, time);
    drawLavaWaterfall(ctx, 920, 64, f + 12, 74, time);
    drawLavaWaterfall(ctx, 1485, 64, f + 12, 74, time);
    drawLavaWaterfall(ctx, 2140, 64, f + 12, 54, time);
    drawVolcanicCorePylon(ctx, 640, f, time);
    drawVolcanicCorePylon(ctx, 1240, f, time);
    drawVolcanicCorePylon(ctx, 1840, f, time);
    // Glowing lava moat rippling right along the base of the Core Arena floor!
    drawMoltenLavaSea(ctx, -40, stage.worldWidth + 40, f + 18, bottomY, time);
  }
}

function findSupportBottomY(
  colX: number,
  topY: number,
  platforms: Platform[],
  stage: StageDef
): number {
  let bestY = stage.worldHeight;
  for (const other of platforms) {
    if (other.oneWay) continue;
    if (colX >= other.x + 2 && colX <= other.x + other.w - 2 && other.y >= topY) {
      if (other.y < bestY) {
        bestY = other.y;
      }
    }
  }
  return bestY;
}

function drawSoftPlatformSupports(
  ctx: CanvasRenderingContext2D,
  platforms: Platform[],
  stage: StageDef
): void {
  const env = stage.environment ?? 'castle';
  const isGoblin = env === 'goblin_camp';
  const isCemetery = env === 'cemetery';
  const isOpenAir =
    stage.isCamp ||
    env === 'sand' ||
    (env === 'dragon' && Boolean(stage.dragonExterior)) ||
    env === 'mushroom' ||
    (stage.roomNumber === 1 && (env === 'castle' || isGoblin || isCemetery)) ||
    (isGoblin && (stage.roomNumber === 3 || stage.roomNumber === 5));

  ctx.save();

  for (const p of platforms) {
    if (!p.oneWay) continue;
    if (p.style === 'bounce_cap' || p.style === 'wind_pad' || p.style === 'grate') continue;

    const leftColX = p.x + Math.min(18, p.w * 0.16);
    const rightColX = p.x + p.w - Math.min(18, p.w * 0.16);
    const topUnderY = p.y + p.h;

    if (env === 'sand') {
      // Sand Fortress: Tapered Sandstone Piers & Warm Desert Archways
      const bottomL = findSupportBottomY(leftColX, topUnderY, platforms, stage);
      const bottomR = findSupportBottomY(rightColX, topUnderY, platforms, stage);
      ctx.fillStyle = 'rgba(92, 54, 21, 0.85)';
      ctx.fillRect(leftColX - 7, topUnderY, 14, bottomL - topUnderY);
      ctx.fillRect(rightColX - 7, topUnderY, 14, bottomR - topUnderY);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(leftColX - 10, topUnderY, 20, 6);
      ctx.fillRect(rightColX - 10, topUnderY, 20, 6);
      if (rightColX - leftColX > 40) {
        const archH = Math.min(30, (rightColX - leftColX) * 0.22);
        ctx.strokeStyle = 'rgba(180, 105, 36, 0.72)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(leftColX, topUnderY + archH);
        ctx.quadraticCurveTo(p.x + p.w / 2, topUnderY - 2, rightColX, topUnderY + archH);
        ctx.stroke();
      }
      continue;
    }

    if (env === 'dragon') {
      // Dragon Crane · Bone-Cove: Driftwood Pier Pilings (0) -> Bone & Vermilion Shrine Posts (1-3) -> Obsidian Cult Columns (4-5)
      const depth = Math.max(0, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
      const postPalette = [
        'rgba(87, 68, 52, 0.92)',
        'rgba(104, 48, 38, 0.9)',
        'rgba(116, 28, 32, 0.9)',
        'rgba(92, 20, 30, 0.92)',
        'rgba(58, 14, 24, 0.94)',
        'rgba(42, 10, 20, 0.95)',
      ];
      const capPalette = ['#d6d3d1', '#5eead4', '#34d399', '#10b981', '#f59e0b', '#fbbf24'];
      const bottomL = findSupportBottomY(leftColX, topUnderY, platforms, stage);
      const bottomR = findSupportBottomY(rightColX, topUnderY, platforms, stage);
      ctx.fillStyle = postPalette[depth];
      ctx.fillRect(leftColX - 6, topUnderY, 12, bottomL - topUnderY);
      ctx.fillRect(rightColX - 6, topUnderY, 12, bottomR - topUnderY);
      // Stepped bone-and-jade bracket caps
      ctx.fillStyle = capPalette[depth];
      ctx.fillRect(leftColX - 11, topUnderY, 22, 5);
      ctx.fillRect(rightColX - 11, topUnderY, 22, 5);
      ctx.fillStyle = depth === 0 ? '#0f766e' : '#065f46';
      ctx.fillRect(leftColX - 8, topUnderY + 5, 16, 4);
      ctx.fillRect(rightColX - 8, topUnderY + 5, 16, 4);
      // Diagonal bone / timber knee braces
      ctx.strokeStyle = depth === 0 ? 'rgba(214, 211, 209, 0.6)' : depth >= 4 ? 'rgba(245, 158, 11, 0.6)' : 'rgba(153, 27, 27, 0.85)';
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.moveTo(leftColX, topUnderY + 28);
      ctx.lineTo(leftColX + 24, topUnderY);
      ctx.moveTo(rightColX, topUnderY + 28);
      ctx.lineTo(rightColX - 24, topUnderY);
      ctx.stroke();
      continue;
    }

    if (env === 'dwarven_mines') {
      // Khaz-Vaelor Mines: Sunlit alpine timber (0) -> warm mine trestles (1) -> wet darkened beams (2-3) -> blackened corrupted iron struts (4-5)
      const depth = Math.max(0, Math.min(5, stage.corruptionStage ?? stage.roomNumber ?? 1));
      const postColors = [
        'rgba(104, 68, 38, 0.94)',
        'rgba(88, 58, 36, 0.92)',
        'rgba(58, 44, 42, 0.9)',
        'rgba(42, 32, 52, 0.9)',
        'rgba(28, 18, 44, 0.92)',
        'rgba(24, 12, 38, 0.94)',
      ];
      const bracketColors = ['#cbd5e1', '#94a3b8', '#64748b', '#8b5cf6', '#a855f7', '#d946ef'];
      const bottomL = findSupportBottomY(leftColX, topUnderY, platforms, stage);
      const bottomR = findSupportBottomY(rightColX, topUnderY, platforms, stage);
      ctx.fillStyle = postColors[depth];
      ctx.fillRect(leftColX - 6, topUnderY, 12, bottomL - topUnderY);
      ctx.fillRect(rightColX - 6, topUnderY, 12, bottomR - topUnderY);
      // Riveted bracket plates
      ctx.fillStyle = bracketColors[depth];
      ctx.fillRect(leftColX - 10, topUnderY, 20, 7);
      ctx.fillRect(rightColX - 10, topUnderY, 20, 7);
      ctx.strokeStyle = depth >= 4 ? 'rgba(168, 85, 247, 0.55)' : 'rgba(100, 116, 139, 0.72)';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(leftColX, topUnderY + 32);
      ctx.lineTo(leftColX + 26, topUnderY);
      ctx.moveTo(rightColX, topUnderY + 32);
      ctx.lineTo(rightColX - 26, topUnderY);
      ctx.stroke();
      continue;
    }

    if (env === 'mushroom') {
      // Mushroom Kingdom: Organic Striated Fungal Stalks supporting Shelf Caps
      const midX = p.x + p.w / 2;
      const bottomM = findSupportBottomY(midX, topUnderY, platforms, stage);
      ctx.fillStyle = 'rgba(56, 46, 82, 0.82)';
      ctx.fillRect(midX - 10, topUnderY, 20, bottomM - topUnderY);
      ctx.fillStyle = 'rgba(192, 132, 252, 0.25)';
      ctx.fillRect(midX - 5, topUnderY, 5, bottomM - topUnderY);
      continue;
    }

    if (env === 'alien') {
      // Alien Ship: Angled Steel Struts & Glowing Cyan Plasma Tethers
      const ceilingY = 148;
      for (const cx of [leftColX, rightColX]) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(cx, ceilingY);
        ctx.lineTo(cx, p.y);
        ctx.stroke();
        ctx.fillStyle = '#334155';
        ctx.fillRect(cx - 6, ceilingY, 12, 6);
        ctx.fillRect(cx - 5, p.y - 5, 10, 5);
      }
      continue;
    }

    if (p.style === 'rafter' && !isOpenAir) {
      // Indoor overhead catwalk / rafter: heavy wrought-iron hanging chains up to the ceiling!
      const ceilingY = 148;
      const chainXs = p.w >= 260 ? [leftColX, p.x + p.w / 2, rightColX] : [leftColX, rightColX];

      for (const cx of chainXs) {
        // Chain core shadow
        ctx.strokeStyle = '#181c28';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(cx, ceilingY);
        ctx.lineTo(cx, p.y);
        ctx.stroke();

        // Interlocking metallic iron links
        ctx.strokeStyle = '#5c667d';
        ctx.lineWidth = 2;
        for (let ly = ceilingY + 4; ly < p.y - 2; ly += 11) {
          ctx.strokeRect(cx - 2.5, ly, 5, 8);
        }

        // Ceiling anchor shackle & rafter collar clamp
        ctx.fillStyle = '#3c4559';
        ctx.fillRect(cx - 8, ceilingY, 16, 8);
        ctx.fillRect(cx - 7, p.y - 6, 14, 7);
        ctx.fillStyle = '#9aa3b8';
        ctx.fillRect(cx - 2, p.y - 4, 4, 3);
      }

      // Under-rafter iron girder brackets
      ctx.strokeStyle = 'rgba(72, 82, 105, 0.75)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(leftColX, topUnderY);
      ctx.lineTo(leftColX + 18, topUnderY + 14);
      ctx.lineTo(rightColX - 18, topUnderY + 14);
      ctx.lineTo(rightColX, topUnderY);
      ctx.stroke();
      continue;
    }

    if (p.style === 'timber' || (p.style === 'rafter' && isGoblin)) {
      // Goblin Camp timber watchtower scaffolding: vertical log stilts + X-cross-bracing + rope lashings!
      const bottomL = findSupportBottomY(leftColX, topUnderY, platforms, stage);
      const bottomR = findSupportBottomY(rightColX, topUnderY, platforms, stage);
      const spanBottom = Math.min(bottomL, bottomR);

      // Vertical timber stilts
      ctx.fillStyle = '#2d1d12';
      ctx.fillRect(leftColX - 5, topUnderY, 10, bottomL - topUnderY);
      ctx.fillRect(rightColX - 5, topUnderY, 10, bottomR - topUnderY);
      ctx.fillStyle = '#4a311f';
      ctx.fillRect(leftColX - 3, topUnderY, 3, bottomL - topUnderY);
      ctx.fillRect(rightColX - 3, topUnderY, 3, bottomR - topUnderY);

      // Center post for wider decks
      if (p.w >= 210) {
        const midX = p.x + p.w / 2;
        const bottomM = findSupportBottomY(midX, topUnderY, platforms, stage);
        ctx.fillStyle = '#26180f';
        ctx.fillRect(midX - 4, topUnderY, 8, bottomM - topUnderY);
      }

      // Cross-braced X-struts between stilts so it reads unmistakably as a wooden tower/scaffold
      const braceStep = 74;
      ctx.strokeStyle = 'rgba(74, 49, 31, 0.78)';
      ctx.lineWidth = 4;
      for (let by = topUnderY + 6; by + 34 < spanBottom; by += braceStep) {
        const nextY = Math.min(spanBottom - 4, by + braceStep);
        ctx.beginPath();
        ctx.moveTo(leftColX, by);
        ctx.lineTo(rightColX, nextY);
        ctx.moveTo(rightColX, by);
        ctx.lineTo(leftColX, nextY);
        ctx.stroke();

        // Horizontal cross-rung & rope bindings
        ctx.fillStyle = '#3b2617';
        ctx.fillRect(leftColX, by - 2, rightColX - leftColX, 5);
        ctx.fillStyle = '#9a7b4f';
        ctx.fillRect(leftColX - 6, by - 3, 12, 5);
        ctx.fillRect(rightColX - 6, by - 3, 12, 5);
      }

      // Diagonal top knee braces directly beneath the deck
      ctx.strokeStyle = '#5c3c24';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(leftColX, topUnderY + 26);
      ctx.lineTo(leftColX + 26, topUnderY);
      ctx.moveTo(rightColX, topUnderY + 26);
      ctx.lineTo(rightColX - 26, topUnderY);
      ctx.stroke();
      continue;
    }

    // Castle Stone/Timber Bridges & Open-Air Gantries: Gothic arched masonry piers + iron trusses!
    const bottomL = findSupportBottomY(leftColX, topUnderY, platforms, stage);
    const bottomR = findSupportBottomY(rightColX, topUnderY, platforms, stage);
    const archSpanW = rightColX - leftColX;

    // Gothic stone piers anchoring both ends down to the ground or pit below
    ctx.fillStyle = 'rgba(26, 29, 42, 0.88)';
    ctx.fillRect(leftColX - 7, topUnderY, 14, bottomL - topUnderY);
    ctx.fillRect(rightColX - 7, topUnderY, 14, bottomR - topUnderY);
    // Highlighted masonry edge + carved capitals
    ctx.fillStyle = 'rgba(74, 83, 108, 0.55)';
    ctx.fillRect(leftColX - 5, topUnderY, 4, bottomL - topUnderY);
    ctx.fillRect(rightColX - 5, topUnderY, 4, bottomR - topUnderY);
    ctx.fillStyle = '#3d455c';
    ctx.fillRect(leftColX - 10, topUnderY, 20, 7);
    ctx.fillRect(rightColX - 10, topUnderY, 20, 7);

    // Arched bridge under-span & iron truss struts
    if (archSpanW > 40) {
      const archH = Math.min(34, archSpanW * 0.24);
      ctx.strokeStyle = 'rgba(78, 86, 112, 0.72)';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(leftColX, topUnderY + archH);
      ctx.quadraticCurveTo(p.x + p.w / 2, topUnderY - 2, rightColX, topUnderY + archH);
      ctx.stroke();

      // Wrought-iron diagonal truss struts beneath bridge deck
      ctx.strokeStyle = 'rgba(54, 60, 80, 0.72)';
      ctx.lineWidth = 2.5;
      const segs = Math.max(2, Math.floor(archSpanW / 44));
      const segW = archSpanW / segs;
      for (let s = 0; s < segs; s++) {
        const sx = leftColX + s * segW;
        ctx.beginPath();
        ctx.moveTo(sx, topUnderY);
        ctx.lineTo(sx + segW / 2, topUnderY + 14);
        ctx.lineTo(sx + segW, topUnderY);
        ctx.stroke();
      }
    }
  }

  ctx.restore();
}

function drawBossGateMarker(
  ctx: CanvasRenderingContext2D,
  bossStartX: number,
  theme: StageTheme,
  floorY = 860
): void {
  const gx = bossStartX + 20;
  const topY = Math.max(120, floorY - 540);
  const h = floorY - topY;
  ctx.fillStyle = '#1b1622';
  ctx.fillRect(gx, topY, 30, h);
  ctx.fillStyle = theme.bossFloorTop;
  ctx.fillRect(gx + 6, topY + 40, 18, 16);
  ctx.fillRect(gx + 6, topY + Math.min(220, h - 60), 18, 16);
}
