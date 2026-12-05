// v13 · Frostwarden lake boss — a real, playable fight in the engine.
// The lake, the hole's surroundings and the sky stay as parallax backdrop; SHE (hole, head, neck, claws, coil)
// is a gameplay entity in the play plane with hurtboxes, attacks and phases. Art = the approved v10 mockup code,
// driven by this state machine (bt = the v10 loop time: 0-4 submerged, 4-6.6 emerge, 6.2 claw slam,
// 7-12 rear/lunge/breath, 12-15.6 retreat).
import { getLakeBossArt } from './lakeBossArt.js';
import type { Platform, Rect, StageDef } from '../types';

export const LAKE_BOSS_NAME = 'The Drowned Queen';
export const LAKE_BOSS_ID = -120000;
export type LakePhase = 'submerged' | 'emerge' | 'grip' | 'attack' | 'retreat' | 'dying' | 'defeated';
export type LakePart = 'clawN' | 'clawF' | 'head' | 'eye';

const ARENA_W = 1500;
const FLOOR = 860;
const K = 0.8; // world units per v10 mockup unit (1 mockup unit = 1 world unit at k=1; she is slightly smaller so the head is reachable)
const HOLE_X = 1100;
const HOLE_Y = FLOOR - 66 * K; // front lip of the hole sits on the arena floor line

interface Wave { x: number; dir: -1 | 1; speed: number; life: number; hit: boolean }
interface Shard { x: number; y: number; vy: number; warn: number; state: 'warn' | 'fall' | 'shatter'; t: number; hit: boolean }
interface Crack { x: number; warn: number; life: number; hit: boolean }

export interface LakeBossState {
  phase: LakePhase;
  phaseTime: number;
  bt: number;
  btPrev: number;
  hp: number;
  maxHp: number;
  tier: 1 | 2 | 3;
  cycle: number;
  god: boolean;
  flash: Record<LakePart, number>;
  slamNDone: boolean;
  slamFDone: boolean;
  waves: Wave[];
  shards: Shard[];
  cracks: Crack[];
  shardTimer: number;
  crackSpawned: boolean;
  wavesSpawned: number;
  dyingTime: number;
  victoryTime: number;
  hitProjectiles: Set<number>;
  floes: { id: string; baseX: number }[];
  hint: string;
  hintTime: number;
  stats: { hitsTaken: number; partHits: Record<LakePart, number>; blocked: number; slamHits: number; breathHits: number; waveHits: number };
}

export interface LakeHost {
  time: number;
  playerHurtbox(): Rect;
  damagePlayer(dmg: number, srcX: number): boolean;
  shake(intensity: number, dur: number): void;
  sparkles(x: number, y: number, n: number, c1: string, c2: string, scale: number): void;
  number(x: number, y: number, text: string, color: string, scale: number, sub?: string): void;
  shockwave(x: number, y: number, maxR: number, color: string, life: number): void;
  hitstop(t: number): void;
  sfx(kind: 'slam' | 'hit' | 'weak' | 'block' | 'roar' | 'victory' | 'rumble' | 'splash' | 'breath' | 'sink' | 'crack' | 'icicle'): void;
  platforms: Platform[];
  onVictory(): void;
}

// ---------- the arena (built from the final Frostwarden room; floors 1-5 stay untouched) ----------
export function makeLakeBossStage(base: StageDef): StageDef {
  const platforms: Platform[] = [
    { id: 'lb-wall-left', x: -40, y: 0, w: 40, h: 1200, style: 'pillar' },
    { id: 'lb-wall-right', x: ARENA_W, y: 0, w: 40, h: 1200, style: 'pillar' },
    { id: 'lb-floor', x: 0, y: FLOOR, w: ARENA_W, h: 220, style: 'boss_floor' },
    // floes + seal-stones: single-jump steps (player jump ≈ 109 px), the high ones are the refuge from the frost wave
    { id: 'lb-floe-a', x: 40, y: FLOOR - 86, w: 130, h: 18, oneWay: true, style: 'stone' },
    { id: 'lb-seal-b', x: 190, y: FLOOR - 170, w: 120, h: 18, oneWay: true, style: 'stone' },
    { id: 'lb-floe-c', x: 330, y: FLOOR - 86, w: 140, h: 18, oneWay: true, style: 'stone' },
    { id: 'lb-floe-d', x: 490, y: FLOOR - 86, w: 130, h: 18, oneWay: true, style: 'stone' },
    { id: 'lb-seal-e', x: 625, y: FLOOR - 170, w: 120, h: 18, oneWay: true, style: 'stone' },
  ];
  return {
    ...base,
    name: 'Boss Fight · The Lake Hole',
    bossName: LAKE_BOSS_NAME,
    worldWidth: ARENA_W,
    floorY: FLOOR,
    spawnX: 110,
    spawnY: FLOOR,
    bossZoneStartX: 0,
    exitDoorX: ARENA_W - 120,
    isBigBossRoom: true,
    platforms,
    torches: [],
    interactables: [],
    hidingSpots: [],
    customSecretWalls: [],
    createEnemies: () => [],
  } as StageDef;
}

export function createLakeBoss(): LakeBossState {
  return {
    phase: 'submerged', phaseTime: 0, bt: 0, btPrev: 0, hp: 100, maxHp: 100, tier: 1, cycle: 0, god: false,
    flash: { clawN: 0, clawF: 0, head: 0, eye: 0 },
    slamNDone: false, slamFDone: false, waves: [], shards: [], cracks: [], shardTimer: 0, crackSpawned: false, wavesSpawned: 0,
    dyingTime: 0, victoryTime: 0, hitProjectiles: new Set(),
    floes: [{ id: 'lb-floe-c', baseX: 330 }, { id: 'lb-floe-d', baseX: 490 }],
    hint: 'Something stirs under the ice…', hintTime: 3,
    stats: { hitsTaken: 0, partHits: { clawN: 0, clawF: 0, head: 0, eye: 0 }, blocked: 0, slamHits: 0, breathHits: 0, waveHits: 0 },
  };
}

// ---------- v10 pose maths (same formulas as the art, so hitboxes match what you see) ----------
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sstep = (a: number, b: number, v: number) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const eoBack = (t: number) => { const c1 = 1.3, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
function bState(t: number) {
  const rise = t < 4 ? 0 : t < 6.6 ? eoBack(clamp((t - 4) / 2.6)) : t < 12.4 ? 1 : t < 14.6 ? 1 - sstep(12.4, 14.6, t) : 0;
  const rear = t < 7 ? 0 : t < 8.4 ? sstep(7, 8.4, t) : t < 8.9 ? lerp(1, -1, sstep(8.4, 8.9, t)) : t < 10.4 ? -1 : t < 12 ? -1 + sstep(10.4, 12, t) : 0;
  const breath = sstep(8.75, 9.05, t) * (1 - sstep(10.1, 10.5, t));
  const gN = sstep(5.95, 6.2, t) * (1 - sstep(12.05, 12.45, t)), gF = sstep(5.45, 5.8, t) * (1 - sstep(12.25, 12.65, t));
  return { rise, rear, breath, gN, gF };
}
function pose(bt: number, time: number) {
  const S = bState(bt), dy = (1 - S.rise) * 600, HS = 0.62;
  const hp = S.rear >= 0 ? [lerp(-130, -40, S.rear), lerp(-300, -388, S.rear), lerp(0, 0.26, S.rear)] : [lerp(-130, -200, -S.rear), lerp(-300, -235, -S.rear), lerp(0, -0.3, -S.rear)];
  const hx = hp[0] + Math.sin(time * 0.6) * 10 * S.rise, hy = hp[1] + dy + Math.sin(time * 1.3) * 6 * S.rise, ha = hp[2] + Math.sin(time * 0.8) * 0.025;
  const HT = (lx: number, ly: number): [number, number] => { const c = Math.cos(ha), s = Math.sin(ha), X = lx * HS, Y = ly * HS * 0.92; return [hx + X * c - Y * s, hy + X * s + Y * c]; };
  const wrN: [number, number] = [lerp(-330, -342, S.gN), lerp(-158, -12, S.gN) + dy * (1 - S.gN)];
  const wrF: [number, number] = [lerp(-212, -232, S.gF), lerp(-150, -98, S.gF) + dy * (1 - S.gF)];
  return { S, HT, ha, wrN, wrF };
}
const W = (lx: number, ly: number): [number, number] => [HOLE_X + lx * K, HOLE_Y + ly * K];
function rectOf(pts: [number, number][], pad = 0): Rect {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  for (const [lx, ly] of pts) { const [x, y] = W(lx, ly); x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
  return { x: x0 - pad, y: y0 - pad, w: x1 - x0 + pad * 2, h: y1 - y0 + pad * 2 };
}
const overlap = (a: Rect, b: Rect) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

export interface LakePartBox { part: LakePart; rect: Rect; vulnerable: boolean; mult: number }
/** Hurtboxes for the current pose. The eye is listed first so it wins over the head. */
export function lakeBossParts(st: LakeBossState, time: number): LakePartBox[] {
  if (st.phase === 'defeated') return [];
  const P = pose(st.bt, time);
  const out: LakePartBox[] = [];
  const risen = P.S.rise > 0.55;
  if (risen) {
    const [ex, ey] = P.HT(-80, -66);
    const eye = rectOf([[ex, ey]], 0);
    out.push({ part: 'eye', rect: { x: eye.x - 30, y: eye.y - 23, w: 60, h: 46 }, vulnerable: headVulnerable(st), mult: 2.5 });
    const head = rectOf([P.HT(-340, 0), P.HT(-300, -100), P.HT(-60, -120), P.HT(180, -70), P.HT(180, 40), P.HT(-150, 50), P.HT(-320, 30)]);
    out.push({ part: 'head', rect: head, vulnerable: headVulnerable(st), mult: 1.5 });
  }
  if (P.S.gN > 0.5) out.push({ part: 'clawN', rect: rectOf([[P.wrN[0] - 78, P.wrN[1] - 30], [P.wrN[0] + 34, P.wrN[1] + 76]]), vulnerable: st.phase === 'grip', mult: 1 });
  if (P.S.gF > 0.5) out.push({ part: 'clawF', rect: rectOf([[P.wrF[0] - 52, P.wrF[1] - 30], [P.wrF[0] + 30, P.wrF[1] + 52]]), vulnerable: st.phase === 'grip', mult: 1 });
  return out;
}
function headVulnerable(st: LakeBossState): boolean {
  return st.phase === 'attack' && st.bt >= 8.9 && st.bt <= 11.4;
}

const tierOf = (st: LakeBossState): 1 | 2 | 3 => (st.hp / st.maxHp <= 0.33 ? 3 : st.hp / st.maxHp <= 0.66 ? 2 : 1);
const SUB_DUR = [3.2, 2.5, 1.8];
const EMERGE_SPD = [1, 1.15, 1.3];
const GRIP_DUR = [4.2, 3.4, 2.7];
const ATTACK_SPD = [1, 1.25, 1.5];
const RETREAT_SPD = [1.1, 1.25, 1.4];

function setPhase(st: LakeBossState, ph: LakePhase, host: LakeHost | null): void {
  st.phase = ph;
  st.phaseTime = 0;
  if (ph === 'submerged' && host) host.sfx('rumble');
  if (ph === 'submerged') { st.bt = 0; st.cycle++; st.slamNDone = false; st.slamFDone = false; st.hint = 'A red glow under the ice — she is coming up. Stay clear of the rim!'; st.hintTime = 2.6; }
  if (ph === 'emerge') { st.bt = 4; if (host) { host.shake(7, 0.5); host.sfx('splash'); host.sfx('roar'); } }
  if (ph === 'grip') { st.bt = 6.6; st.hint = 'She grips the ice — strike her CLAWS!'; st.hintTime = 2.4; }
  if (ph === 'attack') { st.bt = 7; st.wavesSpawned = 0; st.hint = 'She rears back… climb the floes! Hit her HEAD / EYE when it drops.'; st.hintTime = 2.6; }
  if (ph === 'retreat' && host) host.sfx('sink');
  if (ph === 'retreat') { st.bt = 12; st.crackSpawned = false; st.hint = 'She sinks — the ice cracks, keep moving!'; st.hintTime = 2.2; }
}

/** TEST bar helpers */
export function lakeBossSkipPhase(st: LakeBossState): void {
  const order: LakePhase[] = ['submerged', 'emerge', 'grip', 'attack', 'retreat'];
  const i = order.indexOf(st.phase);
  if (i < 0) return;
  setPhase(st, order[(i + 1) % order.length], null);
}
export function lakeBossSetHpPct(st: LakeBossState, pct: number): void {
  if (st.phase === 'dying' || st.phase === 'defeated') return;
  st.hp = Math.max(1, Math.ceil(st.maxHp * pct));
  st.tier = tierOf(st);
}

/** A player hit on a boss part. Returns the damage dealt (0 = blocked). */
export function lakeBossHit(st: LakeBossState, host: LakeHost, box: LakePartBox, baseDmg: number): number {
  const cx = box.rect.x + box.rect.w / 2, cy = box.rect.y + box.rect.h / 2;
  if (st.phase === 'dying' || st.phase === 'defeated') return 0;
  if (!box.vulnerable) {
    st.stats.blocked++;
    host.sparkles(cx, cy, 6, '#94a3b8', '#e2e8f0', 0.7);
    host.number(cx, cy - 20, 'IMMUNE', '#94a3b8', 0.8);
    host.sfx('block');
    return 0;
  }
  const dmg = Math.max(1, Math.round(baseDmg * box.mult));
  st.hp = Math.max(0, st.hp - dmg);
  st.flash[box.part] = 0.22;
  if (box.part === 'eye') st.flash.head = 0.22;
  st.stats.partHits[box.part]++;
  const weak = box.part === 'eye';
  host.number(cx, cy - 24, `${dmg}`, weak ? '#f87171' : box.part === 'head' ? '#fb923c' : '#f8fafc', weak ? 1.5 : 1.1, weak ? 'WEAK SPOT!' : undefined);
  host.sparkles(cx, cy, weak ? 22 : 12, weak ? '#fca5a5' : '#bae6fd', '#ffffff', weak ? 1.3 : 1);
  host.hitstop(weak ? 0.09 : 0.05);
  host.shake(weak ? 6 : 3, 0.14);
  if (weak) host.shockwave(cx, cy, 90, '#fca5a5', 0.28);
  host.sfx(weak ? 'weak' : 'hit');
  const nt = tierOf(st);
  if (nt > st.tier && st.hp > 0) {
    st.tier = nt;
    st.hint = nt === 2 ? 'PHASE II — faster lunges, ice shards fall!' : 'PHASE III — a second frost wave!';
    st.hintTime = 2.8;
    host.number(HOLE_X - 200, FLOOR - 380, nt === 2 ? 'SHE ENRAGES!' : 'FINAL FURY!', '#f87171', 1.6);
    host.shake(10, 0.5);
    host.sfx('roar');
  }
  if (st.hp <= 0) {
    st.phase = 'dying';
    st.phaseTime = 0;
    st.dyingTime = 0;
    if (st.bt < 6.6) st.bt = 6.6;
    st.hint = '';
    host.shake(14, 0.9);
    host.hitstop(0.2);
    host.sfx('roar');
  }
  return dmg;
}

function hurt(st: LakeBossState, host: LakeHost, dmg: number, srcX: number, kind: 'slamHits' | 'breathHits' | 'waveHits' | null): void {
  if (st.god) return;
  if (host.damagePlayer(dmg, srcX)) { st.stats.hitsTaken++; if (kind) st.stats[kind]++; }
}

export function updateLakeBoss(st: LakeBossState, host: LakeHost, dt: number): void {
  const t = host.time;
  const tier = st.tier, ti = tier - 1;
  st.phaseTime += dt;
  st.btPrev = st.bt;
  for (const k of Object.keys(st.flash) as LakePart[]) st.flash[k] = Math.max(0, st.flash[k] - dt);
  st.hintTime = Math.max(0, st.hintTime - dt);
  const pr = host.playerHurtbox();

  switch (st.phase) {
    case 'submerged': {
      st.bt = Math.min(4, (st.phaseTime / SUB_DUR[ti]) * 4);
      if (Math.random() < dt * 3) host.shake(1.6, 0.12); // ice tremor warning
      if (st.phaseTime >= SUB_DUR[ti]) setPhase(st, 'emerge', host);
      break;
    }
    case 'emerge': {
      st.bt = Math.min(6.6, st.bt + dt * EMERGE_SPD[ti]);
      // far claw lands on the back rim (5.8), near claw slams the front rim (6.2)
      if (!st.slamFDone && st.bt >= 5.8) { st.slamFDone = true; slam(st, host, pr, 'clawF'); }
      if (!st.slamNDone && st.bt >= 6.2) { st.slamNDone = true; slam(st, host, pr, 'clawN'); }
      if (st.bt >= 6.6) setPhase(st, 'grip', host);
      break;
    }
    case 'grip': {
      st.bt = 6.6 + 0.35 * clamp(st.phaseTime / GRIP_DUR[ti]);
      if (st.phaseTime >= GRIP_DUR[ti]) setPhase(st, 'attack', host);
      break;
    }
    case 'attack': {
      st.bt = Math.min(12, st.bt + dt * ATTACK_SPD[ti]);
      const P = pose(st.bt, t);
      if (P.S.breath > 0.25) {
        const cone = breathCone(P);
        if (pointsInCone(pr, cone)) hurt(st, host, 2, cone.mx, 'breathHits');
      }
      // the breath hits the floor and rolls along it as a frost wave (jump it, or stand on a floe)
      const waveTimes = tier >= 3 ? [8.95, 9.75] : [8.95];
      while (st.wavesSpawned < waveTimes.length && st.bt >= waveTimes[st.wavesSpawned]) {
        const cone = breathCone(P);
        const fx = cone.dy > 0.05 ? cone.mx + cone.dx * ((FLOOR - cone.my) / cone.dy) : cone.mx;
        st.waves.push({ x: fx, dir: -1, speed: tier >= 3 ? 600 : tier >= 2 ? 540 : 470, life: 4, hit: false });
        host.shockwave(fx, FLOOR - 10, 110, '#bae6fd', 0.35);
        if (st.wavesSpawned === 0) host.sfx('breath');
        st.wavesSpawned++;
      }
      if (st.bt >= 12) setPhase(st, 'retreat', host);
      break;
    }
    case 'retreat': {
      st.bt = Math.min(15.6, st.bt + dt * RETREAT_SPD[ti]);
      if (!st.crackSpawned && st.bt >= 12.6) {
        st.crackSpawned = true;
        const px = pr.x + pr.w / 2;
        host.sfx('crack');
        st.cracks.push({ x: clamp(px, 60, HOLE_X - 300), warn: 0.95, life: 0.5, hit: false });
        st.cracks.push({ x: clamp(px + (Math.random() < 0.5 ? -1 : 1) * (170 + Math.random() * 90), 60, HOLE_X - 300), warn: 1.2, life: 0.5, hit: false });
      }
      if (st.bt >= 15.6) setPhase(st, 'submerged', host);
      break;
    }
    case 'dying': {
      st.dyingTime += dt;
      // she collapses back into the hole (retreat pose, slow), flashing and shedding ice
      st.bt = st.dyingTime < 0.9 ? Math.max(st.bt, 11) : Math.min(15.6, 12.2 + (st.dyingTime - 0.9) * 0.95);
      st.flash.head = st.flash.clawN = st.flash.clawF = Math.sin(st.dyingTime * 18) > 0.3 ? 0.08 : 0;
      if (Math.random() < dt * 8) host.sparkles(HOLE_X - 200 + (Math.random() - 0.5) * 400, FLOOR - 120 - Math.random() * 260, 8, '#bae6fd', '#ffffff', 1.1);
      if (Math.random() < dt * 4) host.shake(5, 0.2);
      if (st.dyingTime >= 4.6) {
        // the ice shatters
        st.phase = 'defeated';
        st.victoryTime = 0;
        host.shake(16, 1.0);
        host.hitstop(0.12);
        for (let i = 0; i < 12; i++) {
          const x = 80 + (i / 11) * (ARENA_W - 160);
          host.sparkles(x, FLOOR - 6, 14, '#e0f2fe', '#7dd3fc', 1.4);
          host.shockwave(x, FLOOR - 4, 70 + (i % 3) * 30, '#e0f2fe', 0.6);
        }
        host.shockwave(HOLE_X, HOLE_Y, 520, '#bae6fd', 0.9);
        host.number(HOLE_X - 360, FLOOR - 420, 'THE ICE SHATTERS!', '#e0f2fe', 1.7);
        host.sfx('victory');
        host.onVictory();
      }
      break;
    }
    case 'defeated': {
      st.victoryTime += dt;
      st.bt = 15.6;
      break;
    }
  }

  // ---- falling ice shards (phase II+: during attack + retreat) ----
  if (tier >= 2 && (st.phase === 'attack' || st.phase === 'retreat')) {
    st.shardTimer -= dt;
    if (st.shardTimer <= 0) {
      st.shardTimer = tier >= 3 ? 0.62 : 0.95;
      const px = pr.x + pr.w / 2;
      const x = clamp(px + (Math.random() - 0.5) * 300, 40, HOLE_X - 260);
      st.shards.push({ x, y: FLOOR - 620, vy: 0, warn: 0.75, state: 'warn', t: 0, hit: false });
    }
  }
  for (const s of st.shards) {
    s.t += dt;
    if (s.state === 'warn' && s.t >= s.warn) { s.state = 'fall'; s.t = 0; }
    else if (s.state === 'fall') {
      s.vy += 2600 * dt; s.y += s.vy * dt;
      const r: Rect = { x: s.x - 9, y: s.y - 34, w: 18, h: 34 };
      if (!s.hit && overlap(r, pr)) { s.hit = true; hurt(st, host, 1, s.x, null); }
      const ground = landingY(host.platforms, s.x, s.y - s.vy * dt, s.y);
      if (ground !== null) { s.y = ground; s.state = 'shatter'; s.t = 0; host.sparkles(s.x, ground - 4, 8, '#e0f2fe', '#93c5fd', 0.8); host.sfx('icicle'); }
    }
  }
  st.shards = st.shards.filter((s) => !(s.state === 'shatter' && s.t > 0.35));

  // ---- frost waves rolling along the floor ----
  for (const w of st.waves) {
    w.x += w.dir * w.speed * dt;
    w.life -= dt;
    const r: Rect = { x: w.x - 34, y: FLOOR - 70, w: 68, h: 70 };
    if (!w.hit && overlap(r, pr)) { w.hit = true; hurt(st, host, 1, w.x - w.dir * 40, 'waveHits'); }
  }
  st.waves = st.waves.filter((w) => w.life > 0 && w.x > -60 && w.x < ARENA_W + 60);

  // ---- ice cracks erupting under the player (retreat) ----
  for (const c of st.cracks) {
    if (c.warn > 0) { c.warn -= dt; if (c.warn <= 0) { host.sparkles(c.x, FLOOR - 20, 14, '#e0f2fe', '#7dd3fc', 1); host.shake(4, 0.18); } continue; }
    c.life -= dt;
    const r: Rect = { x: c.x - 40, y: FLOOR - 88, w: 80, h: 88 };
    if (!c.hit && overlap(r, pr)) { c.hit = true; hurt(st, host, 1, c.x, null); }
  }
  st.cracks = st.cracks.filter((c) => c.warn > 0 || c.life > 0);

  // ---- floes shift while she sinks (and drift a little all the time) ----
  for (const f of st.floes) {
    const plat = host.platforms.find((p) => p.id === f.id);
    if (!plat) continue;
    const amp = st.phase === 'retreat' || st.phase === 'submerged' ? 34 : 10;
    const target = f.baseX + Math.sin(t * 0.7 + f.baseX * 0.01) * amp;
    plat.x += (target - plat.x) * Math.min(1, dt * 1.5);
  }
}

function landingY(plats: Platform[], x: number, y0: number, y1: number): number | null {
  let best: number | null = null;
  for (const p of plats) {
    if (x < p.x || x > p.x + p.w || p.h > 600) continue;
    if (p.y >= y0 - 1 && p.y <= y1 && (best === null || p.y < best)) best = p.y;
  }
  return best;
}

function slam(st: LakeBossState, host: LakeHost, pr: Rect, part: 'clawN' | 'clawF'): void {
  const P = pose(st.bt, host.time);
  const wr = part === 'clawN' ? P.wrN : P.wrF;
  const zone = part === 'clawN' ? rectOf([[wr[0] - 95, wr[1] - 60], [wr[0] + 45, wr[1] + 95]]) : rectOf([[wr[0] - 60, wr[1] - 50], [wr[0] + 35, wr[1] + 62]]);
  const [cx] = W(wr[0] - 20, 0);
  host.shake(part === 'clawN' ? 12 : 7, 0.35);
  host.shockwave(cx, part === 'clawN' ? FLOOR - 6 : zone.y + zone.h - 10, part === 'clawN' ? 190 : 110, '#fca5a5', 0.4);
  host.sparkles(cx, FLOOR - 10, 18, '#e0f2fe', '#fca5a5', 1.2);
  host.sfx('slam');
  // under the claw = hit; the near claw's crack shock also runs along the floor
  const ring: Rect = part === 'clawN' ? { x: cx - 150, y: FLOOR - 46, w: 300, h: 46 } : zone;
  if (overlap(zone, pr) || overlap(ring, pr)) hurt(st, host, 2, cx, 'slamHits');
}

interface Cone { mx: number; my: number; dx: number; dy: number; len: number; spr: number }
function breathCone(P: ReturnType<typeof pose>): Cone {
  const [lx, ly] = P.HT(-335, 58);
  const [mx, my] = W(lx, ly);
  const c = Math.cos(P.ha), s = Math.sin(P.ha), bx = -1, by = 1.3, d = Math.hypot(bx, by);
  return { mx, my, dx: (bx * c - by * s) / d, dy: (bx * s + by * c) / d, len: 520 * K, spr: 0.27 };
}
function pointsInCone(r: Rect, c: Cone): boolean {
  const pts: [number, number][] = [[r.x + r.w / 2, r.y + 4], [r.x + r.w / 2, r.y + r.h / 2], [r.x + r.w / 2, r.y + r.h - 4], [r.x + 2, r.y + r.h / 2], [r.x + r.w - 2, r.y + r.h / 2]];
  for (const [x, y] of pts) {
    const vx = x - c.mx, vy = y - c.my, along = vx * c.dx + vy * c.dy;
    if (along < 0 || along > c.len) continue;
    const across = Math.abs(vx * -c.dy + vy * c.dx);
    if (across <= Math.tan(c.spr) * along + 14) return true;
  }
  return false;
}

// ---------- drawing ----------
let bgLoaded = false;
let bgFailed = false;
let lastBgTime = -1;
let lastBossTime = -1;
/** v10 lake backdrop without the boss (screen space). */
export function drawLakeBossBackground(ctx: CanvasRenderingContext2D, st: LakeBossState, camX: number, vw: number, vh: number, time: number, zoom: number): boolean {
  if (bgFailed) return false;
  try {
    const art = getLakeBossArt();
    if (!bgLoaded) { art.load(); bgLoaded = true; }
    const dt = lastBgTime < 0 ? 1 / 60 : Math.max(0, Math.min(0.05, time - lastBgTime));
    lastBgTime = time;
    const s = Math.max(vw / art.LW, vh / art.LH);
    const camUnits = (camX * (zoom || 1)) / (1.5 * s) - 260;
    ctx.save();
    art.render(ctx, camUnits, time, dt, vw, vh, st.bt);
    ctx.restore();
    return true;
  } catch (err) {
    bgFailed = true;
    console.error('[lakeBoss] backdrop failed', err);
    return false;
  }
}

/** Telegraphs + the boss + her attacks (world space; call after the floor, before floes). */
export function drawLakeBossWorld(ctx: CanvasRenderingContext2D, st: LakeBossState, time: number): void {
  const dt = lastBossTime < 0 ? 1 / 60 : Math.max(0, Math.min(0.05, time - lastBossTime));
  lastBossTime = time;
  // claw-slam warning on the floor while she is still under (red glow under the ice)
  if (st.phase === 'submerged' || (st.phase === 'emerge' && st.bt < 6.2)) {
    const [nx] = W(-362, 0);
    const a = 0.25 + 0.35 * (0.5 + 0.5 * Math.sin(time * (st.phase === 'emerge' ? 18 : 6)));
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(nx, FLOOR - 4, 0, nx, FLOOR - 4, 150);
    g.addColorStop(0, `rgba(255,60,50,${a})`);
    g.addColorStop(1, 'rgba(255,40,40,0)');
    ctx.fillStyle = g;
    ctx.save(); ctx.translate(nx, FLOOR - 4); ctx.scale(1, 0.22); ctx.translate(-nx, -(FLOOR - 4));
    ctx.fillRect(nx - 150, FLOOR - 154, 300, 300); ctx.restore();
    ctx.restore();
  }
  if (st.phase !== 'defeated' || st.victoryTime < 0.1) {
    try {
      getLakeBossArt().boss(ctx, st.bt, st.btPrev, time, dt, HOLE_X, HOLE_Y, K);
    } catch (err) {
      console.error('[lakeBoss] boss art failed', err);
    }
  } else {
    // shattered lake: the hole frozen over with broken plates
    ctx.save();
    ctx.fillStyle = 'rgba(200,225,255,0.18)';
    ctx.beginPath(); ctx.ellipse(HOLE_X, HOLE_Y - 12, 430 * K, 70 * K, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(235,245,255,0.75)'; ctx.lineWidth = 2;
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; ctx.beginPath(); ctx.moveTo(HOLE_X, HOLE_Y - 12); ctx.lineTo(HOLE_X + Math.cos(a) * 430 * K, HOLE_Y - 12 + Math.sin(a) * 70 * K); ctx.stroke(); }
    ctx.restore();
  }
  // hit flashes + "you can hit this now" glints on the vulnerable parts
  const parts = lakeBossParts(st, time);
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (const b of parts) {
    const cx = b.rect.x + b.rect.w / 2, cy = b.rect.y + b.rect.h / 2, rr = Math.max(b.rect.w, b.rect.h) * 0.6;
    const f = st.flash[b.part];
    if (f > 0) {
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rr);
      g.addColorStop(0, `rgba(255,255,255,${Math.min(0.85, f * 4)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
    }
    if (b.vulnerable && st.phase !== 'dying' && b.part !== 'head') {
      const pul = 0.5 + 0.5 * Math.sin(time * 8);
      const col = b.part === 'eye' ? `rgba(255,210,90,${0.35 + 0.35 * pul})` : `rgba(130,220,255,${0.22 + 0.25 * pul})`;
      const r2 = b.part === 'eye' ? 30 : rr * 0.8;
      const g = ctx.createRadialGradient(cx, cy, r2 * 0.3, cx, cy, r2);
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.7, col); g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.fillRect(cx - r2, cy - r2, r2 * 2, r2 * 2);
    }
  }
  ctx.restore();
  // frost waves
  for (const w of st.waves) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(w.x - 60, 0, w.x + 60, 0);
    g.addColorStop(0, 'rgba(160,215,255,0)'); g.addColorStop(0.5, 'rgba(225,245,255,0.75)'); g.addColorStop(1, 'rgba(160,215,255,0.15)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(w.x - 70, FLOOR);
    for (let i = 0; i <= 10; i++) { const x = w.x - 70 + i * 14; ctx.lineTo(x, FLOOR - 40 - Math.sin(i / 10 * Math.PI) * 30 - Math.sin(time * 20 + i) * 5); }
    ctx.lineTo(w.x + 70, FLOOR);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(240,250,255,0.9)';
    for (let i = 0; i < 9; i++) { const x = w.x - 50 + ((i * 37 + time * 300) % 100), y = FLOOR - 10 - ((i * 23 + time * 140) % 60); ctx.fillRect(x, y, 3, 3); }
    ctx.restore();
  }
  // ice cracks: warning line, then spikes
  for (const c of st.cracks) {
    ctx.save();
    if (c.warn > 0) {
      const a = 0.4 + 0.5 * (0.5 + 0.5 * Math.sin(time * 26));
      ctx.strokeStyle = `rgba(255,120,100,${a})`; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(c.x - 46, FLOOR - 2); for (let i = 1; i <= 6; i++) ctx.lineTo(c.x - 46 + i * 15.3, FLOOR - 2 - ((i % 2) * 5)); ctx.stroke();
    } else {
      const h = 88 * Math.min(1, (0.5 - c.life) * 8 + 0.2);
      ctx.fillStyle = '#cfe6ff'; ctx.strokeStyle = '#0a1430'; ctx.lineWidth = 2;
      for (let i = -2; i <= 2; i++) { const bx = c.x + i * 16, hh = h * (1 - Math.abs(i) * 0.22); ctx.beginPath(); ctx.moveTo(bx - 9, FLOOR); ctx.lineTo(bx + i * 3, FLOOR - hh); ctx.lineTo(bx + 9, FLOOR); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    }
    ctx.restore();
  }
  // falling shards (with a shadow warning on the ground)
  for (const s of st.shards) {
    ctx.save();
    if (s.state === 'warn' || s.state === 'fall') {
      const a = s.state === 'warn' ? 0.25 + 0.4 * (s.t / s.warn) : 0.6;
      ctx.fillStyle = `rgba(10,20,40,${a})`;
      const gy = landingY(engineFloorPlats, s.x, -9999, 9999) ?? FLOOR;
      ctx.beginPath(); ctx.ellipse(s.x, gy - 2, 16, 4, 0, 0, Math.PI * 2); ctx.fill();
    }
    if (s.state === 'fall') {
      ctx.fillStyle = '#dbeafe'; ctx.strokeStyle = '#1e3a8a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(s.x - 9, s.y - 30); ctx.lineTo(s.x, s.y - 44); ctx.lineTo(s.x + 9, s.y - 30); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }
}
let engineFloorPlats: Platform[] = [];
export function setLakeBossPlatforms(p: Platform[]): void { engineFloorPlats = p; }

/** Screen-space hints + victory banner (drawn over the game, under the DOM HUD). */
export function drawLakeBossScreen(ctx: CanvasRenderingContext2D, st: LakeBossState, vw: number, vh: number): void {
  ctx.save();
  ctx.textAlign = 'center';
  if (st.hint && st.hintTime > 0 && st.phase !== 'defeated') {
    const a = Math.min(1, st.hintTime * 2);
    ctx.globalAlpha = a;
    ctx.font = '600 15px Georgia, serif';
    const w = ctx.measureText(st.hint).width + 28;
    ctx.fillStyle = 'rgba(8,10,20,0.72)';
    ctx.fillRect(vw / 2 - w / 2, vh - 92, w, 30);
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText(st.hint, vw / 2, vh - 71);
  }
  if (st.phase === 'defeated') {
    const a = Math.min(1, st.victoryTime / 0.8);
    ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(4,8,20,0.55)';
    ctx.fillRect(0, vh * 0.32, vw, 120);
    ctx.font = '700 40px Georgia, serif';
    ctx.fillStyle = '#e0f2fe';
    ctx.fillText('VICTORY', vw / 2, vh * 0.32 + 52);
    ctx.font = '500 17px Georgia, serif';
    ctx.fillStyle = '#93c5fd';
    ctx.fillText(`${LAKE_BOSS_NAME} sinks into the depths — the lake ice shatters.`, vw / 2, vh * 0.32 + 88);
  }
  ctx.restore();
}

export function lakeBossDebugInfo(st: LakeBossState, time: number) {
  return {
    phase: st.phase, bt: Math.round(st.bt * 100) / 100, hp: st.hp, maxHp: st.maxHp, tier: st.tier, cycle: st.cycle, god: st.god,
    parts: lakeBossParts(st, time).map((b) => ({ part: b.part, vulnerable: b.vulnerable, rect: { x: Math.round(b.rect.x), y: Math.round(b.rect.y), w: Math.round(b.rect.w), h: Math.round(b.rect.h) } })),
    stats: st.stats, waves: st.waves.map((w) => Math.round(w.x)), shards: st.shards.length, cracks: st.cracks.length,
    cone: (() => { const P = pose(st.bt, time); if (P.S.breath <= 0.25) return null; const c = breathCone(P); return { mx: Math.round(c.mx), my: Math.round(c.my), dx: +c.dx.toFixed(3), dy: +c.dy.toFixed(3), len: Math.round(c.len) }; })(),
  };
}
