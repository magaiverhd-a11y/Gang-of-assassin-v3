import { Enemy } from './types';

export interface ParadoxSpriteState {
  w: number;
  h: number;
  t: number;
  scale: number;
  bob: number;
  stridePhase: number;
  isMoving: boolean;
  isAirborne: boolean;
  isCharging: boolean;
  chargeProg: number;
  isLunging: boolean;
  isSwinging: boolean;
  windupLift: number;
  pick: (normal: string, hitTint?: string) => string;
}

function poly(
  ctx: CanvasRenderingContext2D,
  pts: Array<[number, number]>,
  fill: string,
  stroke = '#090b14',
  lineWidth = 1.6
): void {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  if (lineWidth > 0) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lineWidth;
    ctx.stroke();
  }
}

function limb(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width: number,
  color: string,
  outline = '#090b14'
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

function glowOrb(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  color: string,
  core = '#ffffff'
): void {
  ctx.save();
  const g = ctx.createRadialGradient(x, y, 0.4, x, y, r * 2.8);
  g.addColorStop(0, color);
  g.addColorStop(0.5, color + '55');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.8, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(x + r * 0.16, y - r * 0.16, r * 0.42, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawClockHalo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  t: number,
  ringColor: string,
  handColor: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = ringColor;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.78, 0, Math.PI * 2);
  ctx.stroke();

  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.25;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * r * 0.8, Math.sin(a) * r * 0.8);
    ctx.lineTo(Math.cos(a) * r * 0.98, Math.sin(a) * r * 0.98);
    ctx.stroke();
  }

  // Twin opposing temporal hands
  ctx.strokeStyle = handColor;
  ctx.lineWidth = 2.2;
  const h1 = t * 1.4;
  const h2 = -t * 3.1;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(h1) * r * 0.65, Math.sin(h1) * r * 0.65);
  ctx.moveTo(0, 0);
  ctx.lineTo(Math.cos(h2) * r * 0.88, Math.sin(h2) * r * 0.88);
  ctx.stroke();
  ctx.restore();
}

function drawStridingLegs(
  ctx: CanvasRenderingContext2D,
  hipY: number,
  w: number,
  stridePhase: number,
  isMoving: boolean,
  isAirborne: boolean,
  upperCol: string,
  bootCol: string,
  legW: number
): void {
  const swing = isAirborne ? 0.55 : isMoving ? Math.sin(stridePhase) : 0;
  const strideX = w * 0.28 * swing;
  const liftL = isMoving && !isAirborne ? Math.max(0, Math.sin(stridePhase)) * 5 : isAirborne ? 5 : 0;
  const liftR = isMoving && !isAirborne ? Math.max(0, -Math.sin(stridePhase)) * 5 : isAirborne ? 2 : 0;

  const bx1 = -w * 0.12;
  const bx2 = bx1 - strideX;
  const by2 = -liftR;
  limb(ctx, bx1, hipY, bx2, by2 - 6, legW, upperCol);
  limb(ctx, bx2, by2 - 9, bx2 + 3, by2, legW * 1.05, bootCol);

  const fx1 = w * 0.1;
  const fx2 = fx1 + strideX;
  const fy2 = -liftL;
  limb(ctx, fx1, hipY, fx2, fy2 - 6, legW, upperCol);
  limb(ctx, fx2, fy2 - 9, fx2 + 4, fy2, legW * 1.05, bootCol);
}

export function drawGhostParadoxEnemySprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  s: ParadoxSpriteState
): boolean {
  const { w, h, t, bob, stridePhase, isMoving, isAirborne, isCharging, chargeProg, isLunging, isSwinging, windupLift, pick } = s;

  switch (enemy.type) {
    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 1: CHRONOS HOURGLASS-WRAITH (Flying brass sandglass specter)
    // ──────────────────────────────────────────────────────────────────────────
    case 'paradox_hourglass_wraith': {
      const hover = Math.sin(t * 4.2) * 5;
      const tilt = isCharging ? -0.22 - chargeProg * 0.35 : Math.sin(t * 2.2) * 0.08;
      ctx.save();
      ctx.translate(0, -h * 0.52 + hover);
      ctx.rotate(tilt);

      // Ectoplasmic tattered spectral tail below hourglass
      for (let i = -2; i <= 2; i++) {
        const wave = Math.sin(t * 5.2 + i * 1.1) * 5;
        poly(
          ctx,
          [
            [i * 5 - 3, 12],
            [i * 5 + 3, 12],
            [i * 7 + wave, 28 + (i % 2 === 0 ? 6 : 0)],
          ],
          pick(i % 2 === 0 ? 'rgba(99,102,241,0.75)' : 'rgba(56,189,248,0.68)'),
          'rgba(15,23,42,0.7)',
          1.1
        );
      }

      // Orbiting brass temporal ring
      ctx.save();
      ctx.rotate(t * 1.8);
      ctx.strokeStyle = pick('#f59e0b');
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 0.56, h * 0.2, 0.35, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Ornate Brass Hourglass Frame (top & bottom plates + twin rods)
      poly(
        ctx,
        [
          [-14, -18],
          [14, -18],
          [12, -13],
          [-12, -13],
        ],
        pick('#d97706')
      );
      poly(
        ctx,
        [
          [-14, 18],
          [14, 18],
          [12, 13],
          [-12, 13],
        ],
        pick('#d97706')
      );
      limb(ctx, -11, -14, -11, 14, 2.4, pick('#fbbf24'));
      limb(ctx, 11, -14, 11, 14, 2.4, pick('#fbbf24'));

      // Twin glass bulbs
      poly(
        ctx,
        [
          [-9, -13],
          [9, -13],
          [2, 0],
          [-2, 0],
        ],
        pick('rgba(165,243,252,0.35)'),
        '#38bdf8',
        1.2
      );
      poly(
        ctx,
        [
          [-2, 0],
          [2, 0],
          [9, 13],
          [-9, 13],
        ],
        pick('rgba(165,243,252,0.35)'),
        '#38bdf8',
        1.2
      );
      // Glowing chrono-sand pouring upward/downward
      poly(
        ctx,
        [
          [-6, 12],
          [6, 12],
          [1, 3],
          [-1, 3],
        ],
        pick(isCharging ? '#fde047' : '#22d3ee'),
        '#090b14',
        0.6
      );
      // Hooded spectral eyes peeking above frame
      poly(
        ctx,
        [
          [-11, -18],
          [0, -30],
          [11, -18],
        ],
        pick('#312e81')
      );
      glowOrb(ctx, 3, -22, 3.2, isCharging ? '#fde047' : '#22d3ee');
      glowOrb(ctx, -3, -22, 2.5, '#818cf8');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 2: ESCHER PENDULUM-REAPER (Tall clockwork hooded scythe-executioner)
    // ──────────────────────────────────────────────────────────────────────────
    case 'paradox_pendulum_reaper': {
      drawStridingLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, pick('#1e1b4b'), pick('#312e81'), 6);
      const yOff = bob - windupLift * 0.4;

      // Flowing indigo-gold clockwork robe
      poly(
        ctx,
        [
          [-14, -h * 0.72 + yOff],
          [14, -h * 0.72 + yOff],
          [18, -h * 0.14 + yOff],
          [-19, -h * 0.12 + yOff],
        ],
        pick('#1e1b4b')
      );
      // Golden Escher sash
      poly(
        ctx,
        [
          [-8, -h * 0.7 + yOff],
          [8, -h * 0.7 + yOff],
          [11, -h * 0.22 + yOff],
          [-6, -h * 0.22 + yOff],
        ],
        pick('#4338ca'),
        '#fbbf24',
        1.2
      );

      // Cowl & split porcelain mask
      poly(
        ctx,
        [
          [-12, -h * 0.72 + yOff],
          [-10, -h * 0.96 + yOff],
          [11, -h * 0.98 + yOff],
          [13, -h * 0.72 + yOff],
        ],
        pick('#312e81')
      );
      poly(
        ctx,
        [
          [-4, -h * 0.92 + yOff],
          [10, -h * 0.9 + yOff],
          [9, -h * 0.75 + yOff],
          [-4, -h * 0.76 + yOff],
        ],
        pick('#e2e8f0')
      );
      glowOrb(ctx, 5, -h * 0.85 + yOff, 3, isCharging ? '#f43f5e' : '#38bdf8');

      // Giant Swinging Brass Pendulum-Scythe
      const swingA = isSwinging || isLunging ? 0.95 : isCharging ? -0.95 - chargeProg * 0.4 : Math.sin(t * 2.6) * 0.18 - 0.15;
      ctx.save();
      ctx.translate(6, -h * 0.62 + yOff);
      ctx.rotate(swingA);
      limb(ctx, -18, 12, 24, -26, 4.2, pick('#b45309'));
      // Pendulum weight at pommel
      ctx.fillStyle = pick('#fbbf24');
      ctx.beginPath();
      ctx.arc(-20, 14, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#090b14';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      // Razor crescent pendulum-blade
      poly(
        ctx,
        [
          [20, -28],
          [34, -18],
          [36, 4],
          [24, 16],
          [26, -6],
          [18, -20],
        ],
        pick(isCharging || isLunging ? '#fde047' : '#94a3b8'),
        '#22d3ee',
        1.5
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 3: NULL-FRAME GLITCH-PHANTOM (Cyan/Magenta chromatic wireframe stalker)
    // ──────────────────────────────────────────────────────────────────────────
    case 'paradox_glitch_phantom': {
      const jitterX = Math.sin(t * 28) > 0.72 ? (Math.sin(t * 71) * 4) : 0;
      const yOff = bob - windupLift * 0.5;
      ctx.save();
      ctx.translate(jitterX, 0);

      // Chromatic aberration afterimage ghost (magenta left, cyan right)
      ctx.globalAlpha = 0.34;
      poly(
        ctx,
        [
          [-16, -h * 0.85 + yOff],
          [8, -h * 0.85 + yOff],
          [12, -h * 0.15 + yOff],
          [-18, -h * 0.15 + yOff],
        ],
        '#e879f9',
        '#e879f9',
        1
      );
      poly(
        ctx,
        [
          [-6, -h * 0.85 + yOff],
          [18, -h * 0.85 + yOff],
          [16, -h * 0.15 + yOff],
          [-8, -h * 0.15 + yOff],
        ],
        '#22d3ee',
        '#22d3ee',
        1
      );
      ctx.globalAlpha = 1;

      drawStridingLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, pick('#0f172a'), pick('#22d3ee'), 5);

      // Sleek cyber-void torso with scanline slices
      poly(
        ctx,
        [
          [-12, -h * 0.74 + yOff],
          [13, -h * 0.74 + yOff],
          [10, -h * 0.32 + yOff],
          [-11, -h * 0.32 + yOff],
        ],
        pick('#111827'),
        '#22d3ee',
        1.5
      );
      // Scanline bands
      ctx.fillStyle = isCharging ? '#f472b6' : '#22d3ee';
      ctx.fillRect(-9, -h * 0.62 + yOff, 18, 2.5);
      ctx.fillRect(-7, -h * 0.48 + yOff, 14, 2.5);

      // Fractured prism head
      poly(
        ctx,
        [
          [-9, -h * 0.76 + yOff],
          [-6, -h * 0.98 + yOff],
          [10, -h * 0.94 + yOff],
          [11, -h * 0.76 + yOff],
        ],
        pick('#1e1b4b'),
        '#e879f9',
        1.5
      );
      // Glowing glitch visor
      ctx.fillStyle = isCharging ? '#fde047' : '#22d3ee';
      ctx.fillRect(0, -h * 0.89 + yOff, 11, 4);

      // Dual neon data-daggers
      const atk = isLunging || isSwinging ? 14 : isCharging ? -6 : 0;
      limb(ctx, 8, -h * 0.62 + yOff, 22 + atk, -h * 0.56 + yOff, 3.5, '#e879f9', '#090b14');
      limb(ctx, -6, -h * 0.56 + yOff, 12 + atk, -h * 0.46 + yOff, 3.2, '#22d3ee', '#090b14');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 4: STASIS ASTROLABE-SENTINEL (Orbiting brass rings & frozen star-core)
    // ──────────────────────────────────────────────────────────────────────────
    case 'paradox_astrolabe_sentinel': {
      const hover = Math.sin(t * 3.4) * 5;
      ctx.save();
      ctx.translate(0, -h * 0.54 + hover);

      // Outer brass astrolabe ring
      ctx.save();
      ctx.rotate(t * (isCharging ? 4.8 : 1.5));
      ctx.strokeStyle = pick('#f59e0b');
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(0, 0, 21, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        poly(
          ctx,
          [
            [Math.cos(a) * 18, Math.sin(a) * 18],
            [Math.cos(a + 0.16) * 26, Math.sin(a + 0.16) * 26],
            [Math.cos(a - 0.16) * 26, Math.sin(a - 0.16) * 26],
          ],
          pick('#fde047')
        );
      }
      ctx.restore();

      // Inner counter-rotating teal stasis ring
      ctx.save();
      ctx.rotate(-t * (isCharging ? 5.6 : 2.2));
      ctx.strokeStyle = pick('#2dd4bf');
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 9, 0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 9, -0.4, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Frozen star-core eye
      glowOrb(ctx, 0, 0, isCharging ? 8.5 : 6.5, isCharging ? '#fde047' : '#2dd4bf');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 1: PHANTOM QUARTERMASTER · RIFT I ADMIRAL-GHOST (Hovering ghost-captain + compass wheel)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_paradox_quartermaster': {
      const hover = Math.sin(t * 3.2) * 7;
      const yOff = hover - windupLift * 0.5;

      // Floating Shattered Ship-Wheel / Compass Halo behind shoulders
      ctx.save();
      ctx.translate(-4, -h * 0.64 + yOff);
      ctx.rotate(t * (enemy.enraged ? 2.4 : 1.1));
      ctx.strokeStyle = pick(enemy.enraged ? '#fde047' : '#38bdf8');
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, 32, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        limb(ctx, Math.cos(a) * 10, Math.sin(a) * 10, Math.cos(a) * 39, Math.sin(a) * 39, 2.5, pick('#d97706'));
      }
      ctx.restore();

      // Swirling ectoplasmic admiral coat (no legs — ghostly vortex tail!)
      for (let i = -3; i <= 3; i++) {
        const wave = Math.sin(t * 5.2 + i * 0.9) * 7;
        poly(
          ctx,
          [
            [i * 6 - 5, -h * 0.25 + yOff],
            [i * 6 + 5, -h * 0.25 + yOff],
            [i * 7 + wave, 2 + Math.abs(i) * 2],
          ],
          pick(i % 2 === 0 ? 'rgba(56,189,248,0.72)' : 'rgba(99,102,241,0.78)'),
          'rgba(15,23,42,0.55)',
          1.2
        );
      }

      // Spectral greatcoat torso
      poly(
        ctx,
        [
          [-24, -h * 0.72 + yOff],
          [24, -h * 0.72 + yOff],
          [28, -h * 0.22 + yOff],
          [-26, -h * 0.22 + yOff],
        ],
        pick('#1e293b'),
        '#38bdf8',
        1.8
      );
      // Gold admiral lapels & rib-lantern core
      poly(
        ctx,
        [
          [-10, -h * 0.68 + yOff],
          [10, -h * 0.68 + yOff],
          [6, -h * 0.36 + yOff],
          [-6, -h * 0.36 + yOff],
        ],
        pick('#0f172a'),
        '#fbbf24',
        1.4
      );
      glowOrb(ctx, 0, -h * 0.54 + yOff, 6.5, enemy.enraged ? '#fde047' : '#22d3ee');

      // Tricorne ghost-admiral hat & glowing skull visage
      poly(
        ctx,
        [
          [-12, -h * 0.88 + yOff],
          [12, -h * 0.88 + yOff],
          [10, -h * 0.72 + yOff],
          [-10, -h * 0.72 + yOff],
        ],
        pick('#cbd5e1')
      );
      poly(
        ctx,
        [
          [-28, -h * 0.86 + yOff],
          [-10, -h * 1.06 + yOff],
          [16, -h * 1.04 + yOff],
          [28, -h * 0.86 + yOff],
        ],
        pick('#1e1b4b'),
        '#fbbf24',
        1.8
      );
      glowOrb(ctx, 5, -h * 0.81 + yOff, 3.6, isCharging ? '#f43f5e' : '#38bdf8');
      glowOrb(ctx, -3, -h * 0.81 + yOff, 3.0, '#22d3ee');

      // Spectral Flintlock-Cutlass Arm
      const slash = isSwinging || isLunging ? 0.8 : isCharging ? -0.75 - chargeProg * 0.35 : Math.sin(t * 2.5) * 0.14;
      ctx.save();
      ctx.translate(18, -h * 0.6 + yOff);
      ctx.rotate(slash);
      limb(ctx, 0, 0, 22, -6, 6, pick('#334155'));
      poly(
        ctx,
        [
          [20, -10],
          [56, -24],
          [60, -14],
          [24, 2],
        ],
        pick(isCharging ? '#fde047' : '#67e8f9'),
        '#090b14',
        1.5
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 2: SPECTRAL BUTLER VEX · ESCHER MAJORDOMO (Aristocrat phantom + twin clockhand rapiers)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_paradox_butler': {
      drawStridingLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, pick('#1e1b4b'), pick('#0f172a'), 7);
      const yOff = bob - windupLift * 0.5;

      // Floating Escher clock-halo behind top-hat
      drawClockHalo(ctx, -4, -h * 0.82 + yOff, 26, t * (enemy.enraged ? 2.2 : 1), '#fbbf24', '#c084fc');

      // Tailcoat coattails snapping behind
      const coatSnap = Math.sin(t * 6) * 6 + (isLunging ? 12 : 0);
      poly(
        ctx,
        [
          [-16, -h * 0.72 + yOff],
          [16, -h * 0.72 + yOff],
          [12, -h * 0.34 + yOff],
          [-26 - coatSnap, -h * 0.14 + yOff],
        ],
        pick('#312e81'),
        '#a78bfa',
        1.5
      );
      // Crimson-violet silk waistcoat & cravat
      poly(
        ctx,
        [
          [-11, -h * 0.7 + yOff],
          [13, -h * 0.7 + yOff],
          [11, -h * 0.34 + yOff],
          [-10, -h * 0.34 + yOff],
        ],
        pick('#4c1d95'),
        '#fbbf24',
        1.4
      );
      poly(
        ctx,
        [
          [0, -h * 0.7 + yOff],
          [7, -h * 0.58 + yOff],
          [0, -h * 0.46 + yOff],
          [-4, -h * 0.58 + yOff],
        ],
        pick('#f8fafc')
      );

      // Pale aristocratic visage + glowing golden monocle + tall clocktower top-hat
      poly(
        ctx,
        [
          [-9, -h * 0.88 + yOff],
          [11, -h * 0.88 + yOff],
          [10, -h * 0.71 + yOff],
          [-9, -h * 0.71 + yOff],
        ],
        pick('#e2e8f0')
      );
      poly(
        ctx,
        [
          [-16, -h * 0.88 + yOff],
          [17, -h * 0.88 + yOff],
          [12, -h * 1.12 + yOff],
          [-12, -h * 1.12 + yOff],
        ],
        pick('#1e1b4b'),
        '#fbbf24',
        1.6
      );
      glowOrb(ctx, 6, -h * 0.81 + yOff, 4, '#fbbf24');

      // Twin Clockhand Rapiers (Hour-blade & Minute-blade)
      const atkA = isSwinging || isLunging ? 0.55 : isCharging ? -0.85 - chargeProg * 0.3 : -0.15;
      ctx.save();
      ctx.translate(14, -h * 0.62 + yOff);
      ctx.rotate(atkA);
      limb(ctx, 0, 0, 20, -4, 5, pick('#312e81'));
      poly(
        ctx,
        [
          [18, -6],
          [66, -2],
          [18, 2],
        ],
        pick('#fde047'),
        '#090b14',
        1.3
      );
      ctx.restore();

      ctx.save();
      ctx.translate(-12, -h * 0.56 + yOff);
      ctx.rotate(-atkA * 0.7 + 0.3);
      limb(ctx, 0, 0, 16, 4, 4.5, pick('#312e81'));
      poly(
        ctx,
        [
          [14, 2],
          [52, 8],
          [14, 10],
        ],
        pick('#c084fc'),
        '#090b14',
        1.3
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 3: CORRUPTED HOLO-SPECTER · RIFT III GLITCH-ENTITY (Neon fractal prism-lich)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_paradox_holo': {
      const hover = Math.sin(t * 4.0) * 8;
      const glitchX = Math.sin(t * 31) > 0.78 ? Math.cos(t * 67) * 5 : 0;
      ctx.save();
      ctx.translate(glitchX, -h * 0.56 + hover);

      // Orbiting neon glitch-cubes (4 satellites)
      for (let i = 0; i < 4; i++) {
        const a = t * (enemy.enraged ? 3.2 : 1.7) + (i * Math.PI) / 2;
        const cx = Math.cos(a) * 38;
        const cy = Math.sin(a) * 22;
        ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#e879f9';
        ctx.fillRect(cx - 5, cy - 5, 10, 10);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(cx - 5, cy - 5, 10, 10);
      }

      // Wireframe diamond fractal body
      ctx.globalAlpha = 0.35;
      poly(
        ctx,
        [
          [-26, 0],
          [0, -44],
          [26, 0],
          [0, 44],
        ],
        '#e879f9',
        '#e879f9',
        1.5
      );
      ctx.globalAlpha = 1;
      poly(
        ctx,
        [
          [-20, -4],
          [0, -38],
          [20, -4],
          [14, 34],
          [0, 44],
          [-14, 34],
        ],
        pick('#0f172a'),
        '#22d3ee',
        2.2
      );

      // Glowing glitch ribs
      ctx.fillStyle = isCharging ? '#fde047' : '#e879f9';
      for (let r = -18; r <= 18; r += 9) {
        ctx.fillRect(-13, r, 26, 3);
      }

      // Floating Holo-Crown & Tri-Eye Visor
      poly(
        ctx,
        [
          [-16, -42],
          [-8, -54],
          [0, -44],
          [8, -54],
          [16, -42],
        ],
        pick('#22d3ee'),
        '#090b14',
        1.4
      );
      glowOrb(ctx, 0, -24, isCharging ? 9 : 7, isCharging ? '#fde047' : '#22d3ee');
      glowOrb(ctx, 9, -24, 3.5, '#e879f9');
      glowOrb(ctx, -9, -24, 3.5, '#e879f9');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 4: SUNKEN RIFT-WARDEN · STASIS ASTROLABE-TITAN (Armored deep-stasis colossus)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_paradox_warden': {
      drawStridingLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, pick('#0f2942'), pick('#155e75'), 10);
      const yOff = bob - windupLift * 0.45;

      // Towering Armored Brass-and-Coral Stasis Cuirass
      poly(
        ctx,
        [
          [-26, -h * 0.76 + yOff],
          [26, -h * 0.76 + yOff],
          [22, -h * 0.28 + yOff],
          [-22, -h * 0.28 + yOff],
        ],
        pick('#164e63'),
        '#2dd4bf',
        2
      );
      // Giant bronze shoulder pauldrons with frozen coral spikes
      poly(
        ctx,
        [
          [-34, -h * 0.78 + yOff],
          [-18, -h * 0.9 + yOff],
          [-10, -h * 0.7 + yOff],
          [-30, -h * 0.64 + yOff],
        ],
        pick('#b45309'),
        '#fde047',
        1.6
      );
      poly(
        ctx,
        [
          [34, -h * 0.78 + yOff],
          [18, -h * 0.9 + yOff],
          [10, -h * 0.7 + yOff],
          [30, -h * 0.64 + yOff],
        ],
        pick('#b45309'),
        '#fde047',
        1.6
      );

      // Brass Stasis Diving-Helm with glowing teal lattice viewport
      ctx.fillStyle = pick('#92400e');
      ctx.beginPath();
      ctx.arc(0, -h * 0.86 + yOff, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2;
      ctx.stroke();
      glowOrb(ctx, 5, -h * 0.86 + yOff, 7, isCharging ? '#fde047' : '#2dd4bf');

      // Colossal Astrolabe-Halberd
      const swing = isSwinging || isLunging ? 0.95 : isCharging ? -0.95 - chargeProg * 0.35 : Math.sin(t * 2.1) * 0.12 - 0.1;
      ctx.save();
      ctx.translate(18, -h * 0.58 + yOff);
      ctx.rotate(swing);
      limb(ctx, -18, 22, 26, -42, 6, pick('#d97706'));
      // Spinning astrolabe head
      ctx.strokeStyle = '#2dd4bf';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(28, -44, 15, 0, Math.PI * 2);
      ctx.stroke();
      poly(
        ctx,
        [
          [26, -64],
          [42, -44],
          [26, -24],
          [18, -44],
        ],
        pick('#67e8f9'),
        '#090b14',
        1.5
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 5 (FINAL BIG BOSS): THE PARADOX PHANTOM · FRACTURED ECHO (3-Phase 4-Armed Temporal Seraph)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_paradox_phantom': {
      const isP3 = enemy.stateTimer >= 100;
      const hover = Math.sin(t * 3.1) * 8;
      const yOff = hover - windupLift * 0.55;
      const auraCol = isP3 ? '#fde047' : enemy.enraged ? '#e879f9' : '#38bdf8';

      // Massive Shattered Grand Clockface Halo behind the Phantom
      drawClockHalo(ctx, 0, -h * 0.68 + yOff, isP3 ? 48 : 42, t * (isP3 ? 2.6 : 1.3), auraCol, '#ffffff');

      // 4 Prism Rift-Wings fanning outward
      for (const side of [-1, 1]) {
        for (let k = 0; k < 2; k++) {
          const flap = Math.sin(t * 4.5 + k * 1.4) * 8;
          poly(
            ctx,
            [
              [side * 12, -h * (0.68 - k * 0.14) + yOff],
              [side * (48 + k * 10), -h * (0.86 - k * 0.18) + yOff + flap],
              [side * (36 + k * 6), -h * (0.56 - k * 0.14) + yOff + flap * 0.5],
            ],
            pick(k === 0 ? 'rgba(99,102,241,0.78)' : 'rgba(34,211,238,0.68)'),
            auraCol,
            1.6
          );
        }
      }

      // Floating tattered astral cloak
      for (let i = -3; i <= 3; i++) {
        const wave = Math.sin(t * 5.6 + i) * 7;
        poly(
          ctx,
          [
            [i * 7 - 5, -h * 0.24 + yOff],
            [i * 7 + 5, -h * 0.24 + yOff],
            [i * 8 + wave, 6],
          ],
          pick(i % 2 === 0 ? '#1e1b4b' : '#312e81'),
          auraCol,
          1.2
        );
      }

      // Sovereign Temporal Torso + Fractured Mirror Core
      poly(
        ctx,
        [
          [-22, -h * 0.76 + yOff],
          [22, -h * 0.76 + yOff],
          [18, -h * 0.22 + yOff],
          [-18, -h * 0.22 + yOff],
        ],
        pick('#0f172a'),
        auraCol,
        2.2
      );
      glowOrb(ctx, 0, -h * 0.54 + yOff, isP3 ? 11 : 8.5, auraCol);

      // Crowned Fractured Mirror-Mask Head
      poly(
        ctx,
        [
          [-13, -h * 0.96 + yOff],
          [0, -h * 1.12 + yOff],
          [13, -h * 0.96 + yOff],
          [11, -h * 0.76 + yOff],
          [-11, -h * 0.76 + yOff],
        ],
        pick('#e2e8f0'),
        auraCol,
        1.8
      );
      // Split temporal mask crack & glowing eyes
      ctx.strokeStyle = '#090b14';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -h * 1.06 + yOff);
      ctx.lineTo(-2, -h * 0.92 + yOff);
      ctx.lineTo(2, -h * 0.78 + yOff);
      ctx.stroke();
      glowOrb(ctx, 5, -h * 0.89 + yOff, 3.8, isP3 ? '#fde047' : '#22d3ee');
      glowOrb(ctx, -5, -h * 0.89 + yOff, 3.8, '#e879f9');

      // Dual Pendulum-Glaives held by twin upper & lower spectral arms
      const atk = isSwinging || isLunging ? 0.88 : isCharging ? -0.95 - chargeProg * 0.35 : Math.sin(t * 2.8) * 0.16;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(side * 22, -h * 0.62 + yOff);
        ctx.rotate(side * atk);
        limb(ctx, 0, 0, side * 24, -10, 5.5, pick('#312e81'));
        poly(
          ctx,
          [
            [side * 22, -16],
            [side * 62, -28],
            [side * 56, -8],
            [side * 22, 0],
          ],
          pick(isP3 ? '#fde047' : '#67e8f9'),
          '#090b14',
          1.5
        );
        ctx.restore();
      }
      return true;
    }

    default:
      return false;
  }
}
