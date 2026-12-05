// v17 TEST: the 10 Frost Warden enemies of mockup v1 (Warg, Harrier, Exile, Wraith, Sentinel, Oracle, Crawler, Brute, Eel, Thrall)
// placed on floors 1-4 in place of the old roster. Each new enemy reuses the AI of an existing frost enemy type (so behaviour is tested
// and fitting), and only the sprite, name, size and HP change. TEST bar "Enemies: old | new" (new = default) rebuilds the floor.
import { ENEMY_SPECS, isFlyingEnemyType } from '../level';
import type { Enemy, EnemyType, StageDef } from '../types';
import { FROST_ATLAS_PNG, FROST_ENEMY_META, FROST_GLOW_PNG } from './frostEnemiesArt';

export const frostEnemyFlag = {
  /** Locked on: the new Frost Warden roster (mockup v1). The old/new switch is not wired. */
  newOn: true,
};

/** skin id -> the AI the enemy runs on. */
const SKIN_AI: Record<string, EnemyType> = {
  frost_warg: 'snow_warg', // fast ground pounce
  rime_harrier: 'crystal_gargoyle', // flyer, swoops over the player, fires a shard fan
  frost_exile: 'ice_lancer', // ground ranged
  whiteout_wraith: 'frost_reaper', // flyer, phasing
  frozen_sentinel: 'ice_juggernaut', // armored shield, ground slam
  rime_oracle: 'rime_caster', // floating caster
  ice_crawler: 'tomb_crawler', // low fast pouncer (swarm)
  crystal_brute: 'ice_juggernaut', // heavy
  rime_eel: 'snow_warg', // leaping ambusher
  drowned_thrall: 'blood_berserker', // ground melee
};

const GROUND_OLD = new Set(['snow_warg', 'ice_lancer', 'ice_juggernaut']);
/** Roster per floor (1-4). g = replaces an old ground enemy, f = an old flyer. Floor 4 has no flyers: the lair + lake edge are all ground and ice. */
const ROSTER: Record<number, { g: string[]; f: string[] }> = {
  1: { g: ['frost_warg'], f: ['rime_harrier'] },
  2: { g: ['frost_exile'], f: ['whiteout_wraith'] },
  3: { g: ['frozen_sentinel'], f: ['rime_oracle'] },
  4: { g: ['ice_crawler', 'rime_eel', 'ice_crawler', 'drowned_thrall', 'crystal_brute', 'rime_eel', 'drowned_thrall'], f: [] },
};

export function frostSkinOf(e: Enemy): string | undefined {
  return (e as unknown as { skin?: string }).skin;
}

/** Replace the old roster of a built frost floor (floors 1-4 only) with the new enemies. Positions are kept (v12 slots). */
export function applyFrostSkins(enemies: Enemy[], stage: StageDef, floor: number, v12: boolean): void {
  const r = ROSTER[floor];
  if (!r || stage.isCamp || stage.isBigBossRoom) return;
  const foes = enemies.filter((e) => !e.isBoss).sort((a, b) => a.x - b.x);
  let gi = 0;
  let fi = 0;
  foes.forEach((e, i) => {
    const wasFlyer = !GROUND_OLD.has(e.type);
    const oldSpec = ENEMY_SPECS[e.type];
    let skin: string;
    // the old floors also add extra flyers: keep at most 5 flyers per floor, the rest become ground enemies of the floor
    if (floor === 4) skin = r.g[i % r.g.length];
    else if (wasFlyer && fi < 5) skin = r.f[fi++ % r.f.length];
    else skin = r.g[gi++ % r.g.length];
    const meta = FROST_ENEMY_META[skin];
    const ai = SKIN_AI[skin];
    const spec = ENEMY_SPECS[ai];
    const perHp = e.maxHp / Math.max(1, oldSpec.hp);
    const hp = Math.max(2, Math.round(perHp * meta.hp));
    e.type = ai;
    (e as unknown as { skin: string }).skin = skin;
    e.name = meta.name;
    e.baseW = spec.baseW;
    e.baseH = spec.baseH;
    e.visionRange = spec.visionRange;
    e.maxHp = hp;
    e.hp = hp;
    const flyNow = isFlyingEnemyType(ai);
    e.onGround = !flyNow;
    if (wasFlyer && !flyNow) e.y = v12 ? e.y + 170 : stage.floorY; // old flyer slot -> ground enemy
    e.homeY = e.y;
    e.homeX = e.x;
  });
}

// ---------------- drawing ----------------
let atlas: HTMLImageElement | null = null;
let glow: HTMLImageElement | null = null;
let ready = 0;
function ensureImages(): boolean {
  if (typeof Image === 'undefined') return false;
  if (!atlas) {
    atlas = new Image();
    glow = new Image();
    atlas.onload = () => ready++;
    glow.onload = () => ready++;
    atlas.src = FROST_ATLAS_PNG;
    glow.src = FROST_GLOW_PNG;
  }
  return ready >= 2;
}

interface AnimMemo { prevCharge: number; fireT: number; deathT: number; swingMax: number }
const memo = new WeakMap<Enemy, AnimMemo>();
function memoOf(e: Enemy): AnimMemo {
  let m = memo.get(e);
  if (!m) { m = { prevCharge: 0, fireT: -1, deathT: -1, swingMax: 0.4 }; memo.set(e, m); }
  return m;
}

const rowOf = (meta: any, row: string) => meta.frames[row] as { x: number; y: number; w: number; h: number; ox: number; oy: number; g: number }[];

function blit(ctx: CanvasRenderingContext2D, meta: any, row: string, idx: number, s: number): void {
  const frs = rowOf(meta, row);
  const f = frs[Math.max(0, Math.min(frs.length - 1, idx))];
  const ax = Math.floor((meta.W + 2) / 2);
  const dx = -(ax + f.ox) * s;
  const dy = -(meta.H - meta.sink + f.oy) * s;
  ctx.drawImage(atlas!, f.x, f.y, f.w, f.h, dx, dy, f.w * s, f.h * s);
  if (f.g && glow) {
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(glow, f.x - 2, f.y - 2, f.w + 4, f.h + 4, dx - 2 * s, dy - 2 * s, (f.w + 4) * s, (f.h + 4) * s);
    ctx.globalCompositeOperation = 'source-over';
  }
}

function scaleFor(meta: any, e: Enemy, tuneScale: number): number {
  const target = e.baseH * tuneScale;
  return Math.max(1.3, Math.min(2.4, target / Math.max(10, meta.bbox[1])));
}

/** Draws a living skinned enemy at its feet position. Returns false when the art is not ready (caller falls back to the old sprite). */
export function drawFrostSkin(ctx: CanvasRenderingContext2D, e: Enemy, tuneScale: number): boolean {
  const skin = frostSkinOf(e);
  if (!skin || !ensureImages()) return false;
  const meta = FROST_ENEMY_META[skin];
  if (!meta) return false;
  const m = memoOf(e);
  const s = scaleFor(meta, e, tuneScale);
  const t = e.animTime;
  const charge = e.attackChargeTimer > 0 ? e.attackChargeTimer : 0;
  const swing = Math.max(e.lungeTimer > 0 ? e.lungeTimer : 0, (e.attackSwingTimer ?? 0) > 0 ? e.attackSwingTimer! : 0);
  if (swing > m.swingMax) m.swingMax = swing;
  if (m.prevCharge > 0 && charge <= 0 && swing <= 0) m.fireT = 0.38; // ranged / caster attacks have no swing timer: play the release frames
  m.prevCharge = charge;
  if (m.fireT > 0) m.fireT -= 1 / 60;

  const n = meta.n.attack as number;
  const half = Math.ceil(n / 2);
  let row = 'idle';
  let idx = 0;
  if (e.flashTimer > 0 && !e.dead) {
    row = 'hit';
    idx = Math.floor(e.flashTimer * 24) % 2;
  } else if (charge > 0) {
    const chargeDur = Math.max(0.22, e.chargeDuration || 0.55);
    const prog = Math.max(0, Math.min(0.999, 1 - charge / chargeDur));
    row = 'attack';
    idx = Math.floor(prog * half);
  } else if (swing > 0) {
    row = 'attack';
    idx = half + Math.min(n - half - 1, Math.floor((1 - swing / Math.max(0.05, m.swingMax)) * (n - half)));
  } else if (m.fireT > 0) {
    row = 'attack';
    idx = half + Math.min(n - half - 1, Math.floor((1 - m.fireT / 0.38) * (n - half)));
  } else if (Math.abs(e.vx) > 14 || (!e.onGround && Math.abs(e.vx) > 6)) {
    row = 'move';
    idx = Math.floor(t * meta.fps.move) % meta.n.move;
  } else {
    idx = Math.floor(t * meta.fps.idle) % meta.n.idle;
  }

  ctx.save();
  ctx.translate(e.x, e.y);
  // soft ground shadow for walkers
  if (!isFlyingEnemyType(e.type)) {
    ctx.fillStyle = 'rgba(2,8,20,0.28)';
    ctx.beginPath();
    ctx.ellipse(0, 1, Math.max(12, meta.bbox[0] * s * 0.42), 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.scale(-e.facing, 1); // art faces left; facing -1 = left
  if ((e.hurtStunTimer ?? 0) > 0 && !e.isBoss) ctx.rotate(0.05);
  const prevSmooth = ctx.imageSmoothingEnabled;
  ctx.imageSmoothingEnabled = false;
  blit(ctx, meta, row, idx, s);
  ctx.imageSmoothingEnabled = prevSmooth;
  ctx.restore();
  return true;
}

/** Death animation of a skinned enemy (the old sprite is not drawn for dead enemies). Returns true while it is still playing. */
export function drawFrostDeath(ctx: CanvasRenderingContext2D, e: Enemy, tuneScale: number): boolean {
  const skin = frostSkinOf(e);
  if (!skin || !ensureImages()) return false;
  const meta = FROST_ENEMY_META[skin];
  if (!meta) return false;
  const m = memoOf(e);
  if (m.deathT < 0) m.deathT = 0;
  m.deathT += 1 / 60;
  const fps = 8;
  const idx = Math.floor(m.deathT * fps);
  if (idx >= meta.n.death + 4) return false;
  const s = scaleFor(meta, e, tuneScale);
  ctx.save();
  ctx.translate(e.x, e.y);
  ctx.scale(-e.facing, 1);
  ctx.imageSmoothingEnabled = false;
  if (idx >= meta.n.death) ctx.globalAlpha = Math.max(0, 1 - (idx - meta.n.death) / 4);
  blit(ctx, meta, 'death', Math.min(idx, meta.n.death - 1), s);
  ctx.restore();
  return true;
}
