import { Enemy } from './types';

export interface FrostAbyssSpriteState {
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
  stroke = '#071324',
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
  outline = '#071324'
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

function drawFrostLegs(
  ctx: CanvasRenderingContext2D,
  hipY: number,
  w: number,
  stridePhase: number,
  isMoving: boolean,
  isAirborne: boolean,
  greaveCol: string,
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
  limb(ctx, bx1, hipY, bx2, by2 - 6, legW, greaveCol);
  limb(ctx, bx2, by2 - 9, bx2 + 3, by2, legW * 1.08, bootCol);

  const fx1 = w * 0.1;
  const fx2 = fx1 + strideX;
  const fy2 = -liftL;
  limb(ctx, fx1, hipY, fx2, fy2 - 6, legW, greaveCol);
  limb(ctx, fx2, fy2 - 9, fx2 + 4, fy2, legW * 1.08, bootCol);
}

function drawAuroraCrownHalo(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  t: number,
  shards: number,
  colA: string,
  colB: string
): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = colA;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < shards; i++) {
    const a = (i / shards) * Math.PI * 2 + t * 0.9;
    const tipR = r + 10 + Math.sin(t * 4 + i) * 3;
    poly(
      ctx,
      [
        [Math.cos(a - 0.12) * (r - 2), Math.sin(a - 0.12) * (r - 2)],
        [Math.cos(a) * tipR, Math.sin(a) * tipR],
        [Math.cos(a + 0.12) * (r - 2), Math.sin(a + 0.12) * (r - 2)],
      ],
      i % 2 === 0 ? colA : colB,
      '#071324',
      1.1
    );
  }
  ctx.restore();
}

export function drawFrostwardenAbyssEnemySprite(
  ctx: CanvasRenderingContext2D,
  enemy: Enemy,
  s: FrostAbyssSpriteState
): boolean {
  const { w, h, t, bob, stridePhase, isMoving, isAirborne, isCharging, chargeProg, isLunging, isSwinging, windupLift, pick } = s;

  switch (enemy.type) {
    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 1: PERMAFROST BELL-WRAITH (Flying frost-shrouded phantom ringing a frozen bronze bell)
    // ──────────────────────────────────────────────────────────────────────────
    case 'abyss_belfry_wraith': {
      const hover = Math.sin(t * 4.1) * 5;
      const bellSwing = Math.sin(t * (isCharging ? 15 : 4.2)) * (isCharging ? 0.32 : 0.12);
      ctx.save();
      ctx.translate(0, -h * 0.52 + hover);

      // Tattered ice-blue shroud below
      for (let i = -2; i <= 2; i++) {
        const wave = Math.sin(t * 5 + i) * 5;
        poly(
          ctx,
          [
            [i * 5 - 3, 6],
            [i * 5 + 3, 6],
            [i * 7 + wave, 26 + (i % 2 === 0 ? 5 : 0)],
          ],
          pick(i % 2 === 0 ? 'rgba(56,189,248,0.72)' : 'rgba(15,23,42,0.84)'),
          '#7dd3fc',
          1.1
        );
      }

      // Cracked Frosted Bronze Bell Shell
      ctx.save();
      ctx.rotate(bellSwing);
      poly(
        ctx,
        [
          [-7, -14],
          [7, -14],
          [14, 6],
          [17, 11],
          [-17, 11],
          [-14, 6],
        ],
        pick('#334155'),
        '#7dd3fc',
        1.7
      );
      // Frost icicles hanging off bell rim
      poly(
        ctx,
        [
          [-14, 11],
          [-9, 11],
          [-11, 18],
        ],
        '#bae6fd',
        '#071324',
        0.9
      );
      poly(
        ctx,
        [
          [8, 11],
          [14, 11],
          [11, 19],
        ],
        '#bae6fd',
        '#071324',
        0.9
      );
      // Glowing cryo clapper
      glowOrb(ctx, 0, 12, isCharging ? 5.5 : 4, isCharging ? '#34d399' : '#38bdf8');
      ctx.restore();

      // Hooded spectral crown above bell
      poly(
        ctx,
        [
          [-11, -13],
          [0, -28],
          [11, -13],
        ],
        pick('#0f172a'),
        '#38bdf8',
        1.4
      );
      glowOrb(ctx, 4, -19, 3, '#38bdf8');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 2: SPIRE GLACIER-HALBERDIER (Frosted vanguard knight with aurora crystal halberd)
    // ──────────────────────────────────────────────────────────────────────────
    case 'abyss_glacier_halberdier': {
      drawFrostLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, pick('#1e3a5f'), pick('#0f172a'), 6.5);
      const yOff = bob - windupLift * 0.4;

      // Layered Glacier Plate Cuirass + Fur Mantle
      poly(
        ctx,
        [
          [-15, -h * 0.74 + yOff],
          [15, -h * 0.74 + yOff],
          [13, -h * 0.32 + yOff],
          [-13, -h * 0.32 + yOff],
        ],
        pick('#1e3a5f'),
        '#7dd3fc',
        1.6
      );
      poly(
        ctx,
        [
          [-18, -h * 0.76 + yOff],
          [18, -h * 0.76 + yOff],
          [14, -h * 0.64 + yOff],
          [-14, -h * 0.64 + yOff],
        ],
        pick('#cbd5e1')
      );

      // Spire-horned visored frost helm
      poly(
        ctx,
        [
          [-10, -h * 0.94 + yOff],
          [11, -h * 0.94 + yOff],
          [12, -h * 0.74 + yOff],
          [-10, -h * 0.74 + yOff],
        ],
        pick('#334155'),
        '#bae6fd',
        1.5
      );
      poly(
        ctx,
        [
          [-6, -h * 0.94 + yOff],
          [-11, -h * 1.12 + yOff],
          [-1, -h * 0.96 + yOff],
        ],
        pick('#7dd3fc')
      );
      glowOrb(ctx, 6, -h * 0.85 + yOff, 3, isCharging ? '#34d399' : '#38bdf8');

      // Jagged Aurora-Crystal Halberd
      const atk = isSwinging || isLunging ? 0.75 : isCharging ? -0.8 - chargeProg * 0.3 : -0.15;
      ctx.save();
      ctx.translate(10, -h * 0.58 + yOff);
      ctx.rotate(atk);
      limb(ctx, -16, 14, 24, -26, 4.4, pick('#475569'));
      poly(
        ctx,
        [
          [20, -28],
          [38, -22],
          [32, -4],
          [18, -14],
        ],
        pick(isCharging ? '#34d399' : '#7dd3fc'),
        '#071324',
        1.4
      );
      poly(
        ctx,
        [
          [20, -28],
          [32, -44],
          [26, -24],
        ],
        pick('#e0f2fe')
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 3: FISSURE ICICLE-STALKER (Hunched permafrost wolf-fiend with crystalline dorsal spines)
    // ──────────────────────────────────────────────────────────────────────────
    case 'abyss_icicle_stalker': {
      const yOff = bob - windupLift * 0.6;
      const run = isMoving || isAirborne ? Math.sin(stridePhase) * 9 : 0;

      // 4 Stalker legs
      limb(ctx, -12, -16 + yOff, -18 - run, 0, 5, pick('#1e293b'));
      limb(ctx, -4, -16 + yOff, -6 + run, 0, 5, pick('#334155'));
      limb(ctx, 10, -16 + yOff, 14 + run, 0, 5, pick('#1e293b'));
      limb(ctx, 14, -16 + yOff, 18 - run, 0, 5, pick('#334155'));

      // Hunched frost-furred wolf body
      poly(
        ctx,
        [
          [-20, -22 + yOff],
          [-6, -34 + yOff],
          [14, -32 + yOff],
          [20, -18 + yOff],
          [-16, -12 + yOff],
        ],
        pick('#1e3a5f'),
        '#7dd3fc',
        1.6
      );

      // Jagged dorsal icicle crystal spines
      for (let i = 0; i < 3; i++) {
        const sx = -12 + i * 9;
        poly(
          ctx,
          [
            [sx - 4, -30 + yOff],
            [sx - 1, -46 + yOff - (i === 1 ? 5 : 0)],
            [sx + 5, -30 + yOff],
          ],
          pick(isCharging ? '#34d399' : '#bae6fd'),
          '#071324',
          1.3
        );
      }

      // Snarling ice-wolf head
      poly(
        ctx,
        [
          [12, -32 + yOff],
          [28, -26 + yOff],
          [24, -18 + yOff],
          [12, -20 + yOff],
        ],
        pick('#334155'),
        '#7dd3fc',
        1.4
      );
      glowOrb(ctx, 20, -26 + yOff, 3, isCharging ? '#f43f5e' : '#38bdf8');
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // REGULAR 4: AURORA CONDUIT-ACOLYTE (Levitating northern-lights mystic with prism staff)
    // ──────────────────────────────────────────────────────────────────────────
    case 'abyss_aurora_acolyte': {
      const hover = Math.sin(t * 3.8) * 6;
      ctx.save();
      ctx.translate(0, -h * 0.52 + hover);

      // Shimmering emerald/cyan aurora ribbon behind back
      ctx.strokeStyle = isCharging ? '#34d399' : '#22d3ee';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-22, -6 + Math.sin(t * 4) * 6);
      ctx.quadraticCurveTo(0, -24 + Math.cos(t * 3.5) * 6, 22, -4 - Math.sin(t * 4) * 6);
      ctx.stroke();

      // Robed floating body
      poly(
        ctx,
        [
          [-11, -14],
          [11, -14],
          [15, 22],
          [-15, 22],
        ],
        pick('#0f2942'),
        '#34d399',
        1.5
      );
      // Crystalline mitre hood
      poly(
        ctx,
        [
          [-10, -14],
          [0, -32],
          [10, -14],
        ],
        pick('#164e63'),
        '#bae6fd',
        1.4
      );
      glowOrb(ctx, 3, -21, 3.2, '#34d399');

      // Prism Conduit Staff
      limb(ctx, 13, -16, 16, 18, 3.5, pick('#94a3b8'));
      glowOrb(ctx, 13, -20, isCharging ? 7.5 : 5, isCharging ? '#fde047' : '#34d399');
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 1: WARDEN-CAPTAIN HALDOR · BELFRY HALBERDIER (Crowned frost-knight + twin aurora banners)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_abyss_warden_captain': {
      drawFrostLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, pick('#1e3a5f'), pick('#0f172a'), 8.5);
      const yOff = bob - windupLift * 0.45;

      // Twin Aurora Shoulder Standards waving behind
      const wave = Math.sin(t * 5) * 7;
      poly(
        ctx,
        [
          [-20, -h * 0.78 + yOff],
          [-34, -h * 1.06 + yOff],
          [-22 + wave, -h * 0.96 + yOff],
          [-14, -h * 0.76 + yOff],
        ],
        pick(enemy.enraged ? '#34d399' : '#0284c7'),
        '#bae6fd',
        1.4
      );

      // Massive Glacial Plate Torso
      poly(
        ctx,
        [
          [-23, -h * 0.76 + yOff],
          [23, -h * 0.76 + yOff],
          [19, -h * 0.28 + yOff],
          [-19, -h * 0.28 + yOff],
        ],
        pick('#1e3a5f'),
        '#7dd3fc',
        2
      );
      // Frost-fur collar & aurora chest crest
      poly(
        ctx,
        [
          [-26, -h * 0.78 + yOff],
          [26, -h * 0.78 + yOff],
          [20, -h * 0.64 + yOff],
          [-20, -h * 0.64 + yOff],
        ],
        pick('#e2e8f0')
      );
      glowOrb(ctx, 0, -h * 0.52 + yOff, 6, enemy.enraged ? '#34d399' : '#38bdf8');

      // Crowned Greathelm
      poly(
        ctx,
        [
          [-12, -h * 0.96 + yOff],
          [12, -h * 0.96 + yOff],
          [14, -h * 0.76 + yOff],
          [-14, -h * 0.76 + yOff],
        ],
        pick('#334155'),
        '#bae6fd',
        1.8
      );
      poly(
        ctx,
        [
          [-14, -h * 0.96 + yOff],
          [-8, -h * 1.12 + yOff],
          [0, -h * 1.0 + yOff],
          [8, -h * 1.12 + yOff],
          [14, -h * 0.96 + yOff],
        ],
        pick('#7dd3fc')
      );
      glowOrb(ctx, 6, -h * 0.86 + yOff, 3.6, '#38bdf8');

      // Towering Belfry Halberd
      const swing = isSwinging || isLunging ? 0.9 : isCharging ? -0.95 - chargeProg * 0.35 : Math.sin(t * 2.4) * 0.14 - 0.1;
      ctx.save();
      ctx.translate(16, -h * 0.58 + yOff);
      ctx.rotate(swing);
      limb(ctx, -20, 20, 26, -40, 5.5, pick('#64748b'));
      poly(
        ctx,
        [
          [22, -44],
          [48, -32],
          [38, -8],
          [20, -24],
        ],
        pick(enemy.enraged ? '#34d399' : '#7dd3fc'),
        '#071324',
        1.6
      );
      poly(
        ctx,
        [
          [22, -44],
          [38, -64],
          [30, -38],
        ],
        pick('#f0f9ff')
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 2: CRYO-SEER ISOLDE · PERMAFROST BELL-MATRON (Levitating oracle + 2 orbiting bronze bells)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_abyss_bell_matron': {
      const hover = Math.sin(t * 3.3) * 8;
      const yOff = hover - windupLift * 0.45;
      const auraCol = enemy.enraged ? '#34d399' : '#38bdf8';

      // Twin Orbiting Permafrost Bronze Bells
      for (const side of [-1, 1]) {
        const bx = side * 34;
        const by = -h * 0.62 + yOff + Math.sin(t * 4.5 + side) * 7;
        poly(
          ctx,
          [
            [bx - 6, by - 10],
            [bx + 6, by - 10],
            [bx + 11, by + 6],
            [bx - 11, by + 6],
          ],
          pick('#475569'),
          auraCol,
          1.6
        );
        glowOrb(ctx, bx, by + 7, 4.5, auraCol);
      }

      // Flowing Frost-Veil Cathedral Gown
      poly(
        ctx,
        [
          [-16, -h * 0.72 + yOff],
          [16, -h * 0.72 + yOff],
          [26, -h * 0.08 + yOff],
          [-26, -h * 0.08 + yOff],
        ],
        pick('#0f2942'),
        '#7dd3fc',
        1.8
      );
      poly(
        ctx,
        [
          [-9, -h * 0.7 + yOff],
          [9, -h * 0.7 + yOff],
          [14, -h * 0.1 + yOff],
          [-14, -h * 0.1 + yOff],
        ],
        pick('#1e3a5f'),
        auraCol,
        1.3
      );

      // Ice-Oracle Crowned Head & Aurora Halo
      drawAuroraCrownHalo(ctx, 0, -h * 0.86 + yOff, 20, t, 6, '#7dd3fc', '#34d399');
      poly(
        ctx,
        [
          [-11, -h * 0.92 + yOff],
          [11, -h * 0.92 + yOff],
          [10, -h * 0.72 + yOff],
          [-10, -h * 0.72 + yOff],
        ],
        pick('#e0f2fe')
      );
      glowOrb(ctx, 4, -h * 0.83 + yOff, 3.6, auraCol);
      glowOrb(ctx, -4, -h * 0.83 + yOff, 3.6, auraCol);

      // Chime Scepter
      limb(ctx, 14, -h * 0.58 + yOff, 30, -h * 0.84 + yOff, 4, pick('#cbd5e1'));
      glowOrb(ctx, 31, -h * 0.87 + yOff, isCharging ? 9 : 6, auraCol);
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 3: RIME-FORGED BEHEMOTH · GLACIER BRIDGE-TITAN (Massive permafrost crystal-golem)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_abyss_rime_colossus': {
      drawFrostLegs(ctx, -h * 0.32, w, stridePhase, isMoving, isAirborne, pick('#1e3a5f'), pick('#0f172a'), 13);
      const yOff = bob - windupLift * 0.4;
      const coreCol = enemy.enraged ? '#34d399' : '#38bdf8';

      // Monolithic Glacial Boulder Torso with crystalline fissures
      poly(
        ctx,
        [
          [-34, -h * 0.82 + yOff],
          [-14, -h * 0.94 + yOff],
          [16, -h * 0.94 + yOff],
          [34, -h * 0.8 + yOff],
          [28, -h * 0.28 + yOff],
          [-28, -h * 0.28 + yOff],
        ],
        pick('#1e3a5f'),
        '#7dd3fc',
        2.2
      );
      // Giant Shoulder Ice-Spire Ridges
      poly(
        ctx,
        [
          [-34, -h * 0.82 + yOff],
          [-26, -h * 1.12 + yOff],
          [-12, -h * 0.92 + yOff],
        ],
        pick('#bae6fd')
      );
      poly(
        ctx,
        [
          [34, -h * 0.8 + yOff],
          [26, -h * 1.12 + yOff],
          [12, -h * 0.92 + yOff],
        ],
        pick('#bae6fd')
      );

      // Glowing Permafrost Reactor Core in chest
      glowOrb(ctx, 0, -h * 0.6 + yOff, isCharging ? 13 : 10, coreCol);
      // Recessed Rune-Eyes
      glowOrb(ctx, 7, -h * 0.82 + yOff, 3.8, coreCol);
      glowOrb(ctx, -4, -h * 0.82 + yOff, 3.4, coreCol);

      // Colossal Crystal Hammer-Fist
      const slam = isSwinging || isLunging ? 0.85 : isCharging ? -0.9 - chargeProg * 0.35 : Math.sin(t * 2.0) * 0.15;
      ctx.save();
      ctx.translate(28, -h * 0.66 + yOff);
      ctx.rotate(slam);
      limb(ctx, 0, 0, 14, 24, 12, pick('#334155'));
      poly(
        ctx,
        [
          [2, 16],
          [28, 12],
          [32, 38],
          [4, 42],
        ],
        pick('#7dd3fc'),
        '#071324',
        1.8
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 4: SERAPHINE FROST-BLADE · SOVEREIGN DUELIST (Swift valkyrie + twin aurora greatswords)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_abyss_frostblade': {
      drawFrostLegs(ctx, -h * 0.36, w, stridePhase, isMoving, isAirborne, pick('#334155'), pick('#7dd3fc'), 6.5);
      const yOff = bob - windupLift * 0.5;
      const bladeCol = enemy.enraged ? '#34d399' : '#38bdf8';

      // Crystalline Valkyrie Wing-Spines behind shoulders
      for (const side of [-1, 1]) {
        const flap = Math.sin(t * 5.2) * 6;
        poly(
          ctx,
          [
            [side * 10, -h * 0.68 + yOff],
            [side * 44, -h * 0.94 + yOff + flap],
            [side * 34, -h * 0.62 + yOff + flap * 0.4],
          ],
          pick('rgba(186,230,253,0.72)'),
          bladeCol,
          1.5
        );
      }

      // Sleek Regal Silver-Ice Cuirass & Tasset Skirt
      poly(
        ctx,
        [
          [-16, -h * 0.74 + yOff],
          [16, -h * 0.74 + yOff],
          [19, -h * 0.24 + yOff],
          [-19, -h * 0.24 + yOff],
        ],
        pick('#1e293b'),
        '#bae6fd',
        1.8
      );
      poly(
        ctx,
        [
          [-10, -h * 0.72 + yOff],
          [10, -h * 0.72 + yOff],
          [7, -h * 0.38 + yOff],
          [-7, -h * 0.38 + yOff],
        ],
        pick('#e0f2fe')
      );

      // Floating Ice-Crown & Sovereign Valkyrie Helm
      poly(
        ctx,
        [
          [-10, -h * 0.92 + yOff],
          [10, -h * 0.92 + yOff],
          [10, -h * 0.74 + yOff],
          [-10, -h * 0.74 + yOff],
        ],
        pick('#cbd5e1')
      );
      poly(
        ctx,
        [
          [-13, -h * 0.96 + yOff],
          [-6, -h * 1.12 + yOff],
          [0, -h * 1.0 + yOff],
          [6, -h * 1.12 + yOff],
          [13, -h * 0.96 + yOff],
        ],
        pick(bladeCol)
      );
      glowOrb(ctx, 5, -h * 0.84 + yOff, 3.2, bladeCol);

      // Twin Translucent Aurora Greatswords
      const atk = isSwinging || isLunging ? 0.85 : isCharging ? -0.95 - chargeProg * 0.35 : -0.18;
      ctx.save();
      ctx.translate(14, -h * 0.62 + yOff);
      ctx.rotate(atk);
      poly(
        ctx,
        [
          [8, -6],
          [66, -3],
          [58, 4],
          [8, 4],
        ],
        pick(bladeCol),
        '#f0f9ff',
        1.4
      );
      ctx.restore();

      ctx.save();
      ctx.translate(-12, -h * 0.56 + yOff);
      ctx.rotate(-atk * 0.65 + 0.35);
      poly(
        ctx,
        [
          [6, -4],
          [52, 0],
          [46, 6],
          [6, 4],
        ],
        pick('#bae6fd'),
        '#071324',
        1.3
      );
      ctx.restore();
      return true;
    }

    // ──────────────────────────────────────────────────────────────────────────
    // BOSS 5 (FINAL BIG BOSS): HIGH WARDEN BOREALIS · SOVEREIGN OF THE GLACIAL ABYSS (3-Phase Emperor)
    // ──────────────────────────────────────────────────────────────────────────
    case 'boss_abyss_borealis': {
      const isP3 = enemy.stateTimer >= 100;
      const yOff = bob - windupLift * 0.5;
      const auraCol = isP3 ? '#fde047' : enemy.enraged ? '#34d399' : '#38bdf8';

      // Orbiting Sovereign Aurora Crown-Halo behind cathedral shoulders
      drawAuroraCrownHalo(ctx, 0, -h * 0.74 + yOff, isP3 ? 46 : 40, t * (isP3 ? 2.4 : 1.1), 10, auraCol, '#e0f2fe');

      // Sweeping Sovereign Blizzard Cape
      const capeWave = Math.sin(t * 5.2) * 9;
      poly(
        ctx,
        [
          [-26, -h * 0.78 + yOff],
          [26, -h * 0.78 + yOff],
          [38 + capeWave, -h * 0.06 + yOff],
          [-40 - capeWave, -h * 0.06 + yOff],
        ],
        pick('#0c1f3a'),
        auraCol,
        1.8
      );

      drawFrostLegs(ctx, -h * 0.34, w, stridePhase, isMoving, isAirborne, pick('#1e3a5f'), pick('#0f172a'), 10);

      // Towering Cathedral-Plate Armor + Ribbed Frost Spire Pauldrons
      poly(
        ctx,
        [
          [-28, -h * 0.8 + yOff],
          [28, -h * 0.8 + yOff],
          [22, -h * 0.28 + yOff],
          [-22, -h * 0.28 + yOff],
        ],
        pick('#1e3a5f'),
        '#bae6fd',
        2.2
      );
      for (const side of [-1, 1]) {
        poly(
          ctx,
          [
            [side * 20, -h * 0.8 + yOff],
            [side * 38, -h * 1.02 + yOff],
            [side * 36, -h * 0.68 + yOff],
            [side * 18, -h * 0.64 + yOff],
          ],
          pick('#334155'),
          auraCol,
          1.8
        );
      }
      // Sovereign Heart-Diamond Core
      glowOrb(ctx, 0, -h * 0.56 + yOff, isP3 ? 11.5 : 8.5, auraCol);

      // Crowned Emperor Glacial Helm
      poly(
        ctx,
        [
          [-14, -h * 0.98 + yOff],
          [14, -h * 0.98 + yOff],
          [15, -h * 0.78 + yOff],
          [-15, -h * 0.78 + yOff],
        ],
        pick('#0f172a'),
        '#bae6fd',
        1.8
      );
      // 5-Spire Abyssal Crown
      poly(
        ctx,
        [
          [-18, -h * 0.98 + yOff],
          [-12, -h * 1.18 + yOff],
          [-4, -h * 1.04 + yOff],
          [0, -h * 1.24 + yOff],
          [4, -h * 1.04 + yOff],
          [12, -h * 1.18 + yOff],
          [18, -h * 0.98 + yOff],
        ],
        pick(auraCol),
        '#071324',
        1.6
      );
      glowOrb(ctx, 6, -h * 0.88 + yOff, 3.8, auraCol);
      glowOrb(ctx, -4, -h * 0.88 + yOff, 3.4, auraCol);

      // Colossal Glacial Cathedral-Lance
      const atk = isSwinging || isLunging ? 0.72 : isCharging ? -0.95 - chargeProg * 0.35 : -0.15;
      ctx.save();
      ctx.translate(22, -h * 0.58 + yOff);
      ctx.rotate(atk);
      limb(ctx, -26, 10, 24, -12, 6.5, pick('#94a3b8'));
      poly(
        ctx,
        [
          [22, -20],
          [82, -26],
          [72, -10],
          [22, -2],
        ],
        pick(isP3 ? '#fde047' : '#7dd3fc'),
        '#ffffff',
        1.6
      );
      ctx.restore();
      return true;
    }

    default:
      return false;
  }
}
