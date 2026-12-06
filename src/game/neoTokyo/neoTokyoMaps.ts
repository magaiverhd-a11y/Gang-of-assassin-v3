// Approved Neo-Tokyo stage v2 layouts (the owner's locked test page), expressed as game platforms.
// Collision rects match that page. Visual kind is `neoKind`. Enemies are placed later, not here.
import { CV_GRAVITY } from '../castlevaniaFeel';
import type { Platform } from '../types';

export interface NeoBacking {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'noodle' | 'tower' | 'skybridge' | 'foundry' | 'gang';
}

export interface NeoMapArt {
  near?: 'monorail' | 'maglev' | 'towers' | 'cranes';
  trackY?: number;
  nearBase?: number;
  nearRange?: number;
  nearTopMin?: number;
  backBase?: number;
  backTopMin?: number;
  backTopRange?: number;
  landmark?: 'oni';
  high?: boolean;
}

export interface NeoHq {
  lx: number;
  w: number;
  h: number;
  dy?: number;
}

export interface NeoMap {
  index: number;
  id: string;
  name: string;
  W: number;
  H: number;
  F: number;
  tall: boolean;
  spawn: [number, number];
  exit: { x: number; y: number };
  bossZone: number;
  boss: { x: number; y: number };
  hq?: NeoHq;
  hOff?: number;
  art: NeoMapArt;
  route: number[][];
  platforms: Platform[];
  /** Dark structural fill behind cut-away floors so slabs are not floating. Painted into the playfield, not its own layer. */
  backings: NeoBacking[];
}

/** Approved-page pad speed was tuned for gravity 2000. Convert to the same jump HEIGHT under Castlevania gravity. */
export function magLiftVy(approvedUp: number): number {
  const height = (approvedUp * approvedUp) / (2 * 2000);
  return -Math.sqrt(2 * CV_GRAVITY * Math.max(1, height));
}

interface Build {
  id: string;
  n: number;
  plats: Platform[];
  bossFloor: boolean;
}

function makeBuild(id: string): Build {
  return { id, n: 0, plats: [], bossFloor: false };
}

function push(b: Build, p: Platform): void {
  b.plats.push(p);
}

function S(
  b: Build,
  x: number,
  y: number,
  w: number,
  h: number,
  kind: string,
  o: { seed?: number; boss?: boolean } = {}
): void {
  const boss = Boolean(o.boss) || kind === 'precinct' || kind === 'helipad' || kind === 'core';
  push(b, {
    id: `${b.id}-${b.n++}`,
    x,
    y,
    w,
    h,
    style: boss ? 'boss_floor' : 'stone',
    neoKind: kind,
    neoSeed: o.seed,
  });
}

function O(
  b: Build,
  x: number,
  y: number,
  w: number,
  kind: string,
  o: {
    h?: number;
    v?: number;
    conv?: 1 | -1;
    ch?: string;
    move?: { ax: 'x' | 'y'; a: number; b: number; sp: number; pause: number };
  } = {}
): void {
  const pad = kind === 'pad';
  const conv = kind === 'conveyor';
  const p: Platform = {
    id: `${b.id}-${b.n++}`,
    x,
    y,
    w,
    h: o.h ?? 14,
    oneWay: true,
    style: pad ? 'cyber_jump_pad' : conv ? 'cyber_conveyor' : 'bridge',
    neoKind: kind,
    neoCh: o.ch,
  };
  if (pad) p.launchVy = magLiftVy(o.v ?? 1800);
  if (conv) p.conveyorDir = o.conv ?? 1;
  if (o.move) {
    p.neoMove = {
      axis: o.move.ax,
      a: o.move.a,
      b: o.move.b,
      speed: o.move.sp,
      pause: o.move.pause,
    };
    if (o.move.ax === 'x') p.x = o.move.a;
    else p.y = o.move.a;
  }
  push(b, p);
}

function mapSector7(): NeoMap {
  const W = 5600, H = 1800, F = 1640;
  const b = makeBuild('cy1');
  S(b, 0, F, W, H - F, 'street');
  O(b, 90, 1500, 210, 'fireesc');
  O(b, 30, 1380, 200, 'fireesc');
  O(b, 110, 1260, 190, 'fireesc');
  O(b, 30, 1140, 200, 'fireesc');
  S(b, 260, 1040, 500, F - 1040, 'bldg', { seed: 11 });
  S(b, 400, 992, 84, 48, 'ac');
  O(b, 560, 900, 130, 'tank', { h: 16 });
  O(b, 760, 1030, 400, 'cable');
  S(b, 1160, 900, 400, F - 900, 'bldg', { seed: 23 });
  O(b, 1220, 760, 270, 'billboard', { h: 18 });
  O(b, 1580, 700, 150, 'sign', { h: 16 });
  S(b, 1800, 640, 500, F - 640, 'bldg', { seed: 37 });
  S(b, 1880, 592, 90, 48, 'ac');
  S(b, 2140, 598, 70, 42, 'ac');
  O(b, 2300, 600, 400, 'cable');
  O(b, 2700, 860, 450, 'roof', { h: 18 });
  O(b, 2720, 1040, 410, 'slab', { h: 18 });
  O(b, 2720, 1220, 410, 'slab', { h: 18 });
  S(b, 2700, 1238, 450, F - 1238, 'bldg', { seed: 41 });
  O(b, 3150, 1050, 150, 'awning');
  O(b, 3214, 1036, 60, 'pad', { h: 14, v: 1460 });
  O(b, 3290, 860, 70, 'sill');
  S(b, 3350, 560, 450, F - 560, 'bldg', { seed: 53 });
  S(b, 3420, 512, 100, 48, 'ac');
  O(b, 3800, 540, 450, 'cable');
  S(b, 4250, 720, W - 4250, F - 720, 'precinct', { seed: 67 });
  O(b, 4600, 540, 230, 'billboard', { h: 18 });
  O(b, 5060, 540, 230, 'billboard', { h: 18 });
  for (const [x, v] of [[1640, 1800], [2480, 1800], [3230, 1750], [4120, 2000], [860, 1800]] as const) {
    O(b, x, F - 14, 64, 'pad', { h: 14, v });
  }
  return {
    index: 0,
    id: 'm1',
    name: 'Map 1 · Sector 7 Rain Edge',
    W, H, F,
    tall: false,
    spawn: [150, 1500],
    exit: { x: 5470, y: 720 },
    bossZone: 4400,
    boss: { x: 5140, y: 720 },
    hq: { lx: 760, w: 150, h: 520 },
    art: {},
    route: [[150, 1450], [600, 1000], [1300, 820], [1700, 680], [2300, 600], [2920, 980], [3250, 820], [3600, 540], [4300, 560], [5000, 620], [5480, 660]],
    platforms: b.plats,
    backings: [{ x: 2700, y: 860, w: 450, h: 378, kind: 'noodle' }],
  };
}

function mapRooftopRun(): NeoMap {
  const W = 5800, H = 2000, F = 1880;
  const b = makeBuild('cy2');
  S(b, 0, F, W, H - F, 'street');
  S(b, 0, 1000, 700, F - 1000, 'bldg', { seed: 3 });
  S(b, 440, 952, 100, 48, 'ac');
  O(b, 720, 1000, 220, 'maglev', { h: 16, move: { ax: 'x', a: 720, b: 980, sp: 70, pause: 1.4 } });
  S(b, 1200, 1024, 500, F - 1024, 'bldg', { seed: 15 });
  S(b, 1200, 484, 20, 880 - 484, 'wall');
  S(b, 1680, 484, 20, 1000 - 484, 'wall');
  S(b, 1220, 1000, 460, 24, 'slab');
  S(b, 1220, 820, 80, 24, 'slab');
  S(b, 1420, 820, 260, 24, 'slab');
  O(b, 1340, 910, 140, 'desk');
  S(b, 1220, 640, 320, 24, 'slab');
  S(b, 1660, 640, 20, 24, 'slab');
  O(b, 1500, 730, 140, 'desk');
  O(b, 1260, 560, 140, 'desk');
  S(b, 1180, 460, 120, 24, 'deck');
  S(b, 1420, 460, 300, 24, 'deck');
  O(b, 1400, 340, 160, 'billboard', { h: 18 });
  O(b, 1860, 520, 230, 'billboard', { h: 18 });
  O(b, 2170, 440, 240, 'billboard', { h: 18 });
  S(b, 2490, 380, 620, F - 380, 'bldg', { seed: 29 });
  S(b, 2560, 332, 120, 48, 'ac');
  O(b, 2640, 240, 360, 'billboard', { h: 18 });
  O(b, 3110, 600, 540, 'tube', { h: 10 });
  S(b, 3110, 700, 540, 20, 'tubefloor');
  S(b, 3650, 640, 460, F - 640, 'bldg', { seed: 41 });
  S(b, 3920, 592, 100, 48, 'ac');
  O(b, 4110, 700, 160, 'maglev', { h: 16, move: { ax: 'x', a: 4110, b: 4290, sp: 60, pause: 1.4 } });
  S(b, 4450, 820, W - 4450, F - 820, 'helipad', { seed: 53 });
  O(b, 4800, 640, 230, 'billboard', { h: 18 });
  O(b, 5260, 640, 230, 'billboard', { h: 18 });
  for (const x of [900, 2200, 3300, 4300]) O(b, x, F - 14, 64, 'pad', { h: 14, v: 2300 });
  return {
    index: 1,
    id: 'm2',
    name: 'Map 2 · Skyscraper Rooftop Run',
    W, H, F,
    tall: false,
    spawn: [120, 1000],
    exit: { x: 5690, y: 820 },
    bossZone: 4600,
    boss: { x: 5150, y: 820 },
    hq: { lx: 720, w: 210, h: 600, dy: 160 },
    art: { near: 'maglev', trackY: 520, nearBase: 640, nearRange: 420, backBase: 1150 },
    route: [[120, 980], [600, 960], [1000, 980], [1300, 960], [1420, 800], [1450, 620], [1400, 440], [1950, 500], [2300, 420], [2800, 340], [3300, 580], [3500, 680], [3900, 600], [4250, 680], [4800, 780], [5650, 780]],
    platforms: b.plats,
    backings: [
      { x: 1220, y: 484, w: 460, h: 540, kind: 'tower' },
      { x: 3110, y: 610, w: 540, h: 110, kind: 'skybridge' },
    ],
  };
}

function mapMegatower(): NeoMap {
  const W = 3000, H = 3600, F = 3460;
  const b = makeBuild('cy3');
  const TX0 = 900, TX1 = 2400;
  S(b, 0, F, W, H - F, 'street');
  S(b, 0, 3220, 380, F - 3220, 'bldg', { seed: 5 });
  S(b, 220, 3176, 80, 44, 'ac');
  O(b, 420, 3120, 140, 'sign', { h: 16 });
  O(b, 640, 3100, 150, 'gondola', { h: 16, move: { ax: 'y', a: 3100, b: 2700, sp: 70, pause: 1.2 } });
  O(b, 470, 2620, 170, 'sign', { h: 16 });
  O(b, 770, 2500, 130, 'sill');
  S(b, TX0, 604, 20, 2370 - 604, 'wall');
  S(b, TX0, 2500, 20, F - 2500, 'wall');
  S(b, TX1 - 20, 604, 20, 780 - 604, 'wall');
  S(b, TX1 - 20, 900, 20, 1420 - 900, 'wall');
  S(b, TX1 - 20, 1540, 20, F - 1540, 'wall');
  const slab = (y: number, holes: Array<[number, number]>) => {
    let x = TX0 + 20;
    const segs: Array<[number, number]> = [];
    for (const [a, c] of holes) {
      segs.push([x, a]);
      x = c;
    }
    segs.push([x, TX1 - 20]);
    for (const [a, c] of segs) if (c > a) S(b, a, y, c - a, 24, 'slab');
  };
  slab(3140, []);
  slab(2820, []);
  slab(2500, []);
  slab(2180, [[1180, 1300], [1960, 2080]]);
  O(b, 1060, 2340, 150, 'desk');
  O(b, 1220, 2026, 140, 'duct');
  slab(1860, [[1600, 1720], [1960, 2080]]);
  O(b, 1500, 2020, 150, 'desk');
  slab(1540, [[1960, 2080]]);
  slab(1220, []);
  slab(900, []);
  O(b, 1320, 740, 140, 'desk');
  O(b, 1966, 2500, 108, 'elevator', { h: 16, move: { ax: 'y', a: 2500, b: 1540, sp: 110, pause: 1.6 } });
  O(b, 2400, 1540, 180, 'balcony');
  O(b, 2620, 1420, 150, 'sign', { h: 16 });
  O(b, 2460, 1300, 150, 'sign', { h: 16 });
  S(b, 2800, 1260, 200, F - 1260, 'bldg', { seed: 17 });
  O(b, 2440, 1250, 160, 'gondola', { h: 16, move: { ax: 'y', a: 1250, b: 950, sp: 60, pause: 1.4 } });
  O(b, 2400, 900, 130, 'sill');
  S(b, 880, 580, 1240 - 880, 24, 'deck', { boss: true });
  S(b, 1360, 580, 2420 - 1360, 24, 'deck', { boss: true });
  O(b, 1500, 440, 200, 'billboard', { h: 18 });
  O(b, 1800, 320, 160, 'billboard', { h: 18 });
  O(b, 1140, 420, 160, 'billboard', { h: 18 });
  O(b, 500, F - 14, 64, 'pad', { h: 14, v: 1800 });
  O(b, 2600, F - 14, 64, 'pad', { h: 14, v: 1800 });
  return {
    index: 2,
    id: 'm3',
    name: 'Map 3 · Kuro-Corp Megatower',
    W, H, F,
    tall: true,
    spawn: [140, 3220],
    exit: { x: 2300, y: 580 },
    bossZone: 1400,
    boss: { x: 1820, y: 580 },
    hq: { lx: 640, w: 300, h: 700 },
    art: {},
    route: [[150, 3200], [700, 2900], [700, 2600], [1200, 2450], [1300, 2150], [2000, 1900], [2000, 1560], [2500, 1450], [2600, 1150], [2300, 880], [1400, 700], [1600, 450], [1850, 330]],
    platforms: b.plats,
    backings: [{ x: 920, y: 604, w: 1460, h: 2536, kind: 'tower' }],
  };
}

function mapFoundry(): NeoMap {
  const W = 4600, H = 2400, F = 2280;
  const b = makeBuild('cy4');
  S(b, 0, F, W, H - F, 'street');
  S(b, 0, 1380, 420, F - 1380, 'bldg', { seed: 61 });
  O(b, 0, 1200, 600, 'crane', { h: 16 });
  O(b, 160, 1290, 160, 'sill');
  S(b, 600, 300, 20, 1080 - 300, 'wall');
  S(b, 600, 1200, 20, F - 1200, 'wall');
  S(b, 3780, 300, 20, 340 - 300, 'wall');
  S(b, 3780, 460, 20, F - 460, 'wall');
  S(b, 600, 280, 3200, 20, 'slab');
  S(b, 620, 1200, 530, 24, 'slab');
  O(b, 1150, 1200, 500, 'conveyor', { h: 16, conv: 1 });
  O(b, 1660, 1200, 120, 'lift', { h: 16, move: { ax: 'y', a: 1200, b: 820, sp: 80, pause: 1.2 } });
  S(b, 1780, 820, 520, 24, 'slab');
  S(b, 2300, 820, 800, 24, 'slab');
  S(b, 2400, 700, 80, 120, 'rack');
  S(b, 2600, 640, 80, 180, 'rack');
  S(b, 2800, 700, 80, 120, 'rack');
  O(b, 2480, 560, 120, 'duct');
  S(b, 3100, 820, 300, 24, 'slab');
  O(b, 3420, 700, 200, 'gantry');
  O(b, 3200, 580, 200, 'gantry');
  O(b, 3440, 460, 260, 'gantry');
  O(b, 3120, 340, 300, 'conveyor', { h: 16, conv: 1 });
  O(b, 800, 1960, 520, 'conveyor', { h: 16, conv: 1 });
  O(b, 1500, 1720, 500, 'conveyor', { h: 16, conv: -1 });
  O(b, 900, 1480, 300, 'gantry');
  O(b, 2300, 1500, 360, 'gantry');
  O(b, 2900, 1250, 300, 'gantry');
  S(b, 1300, 2160, 120, 120, 'crate');
  S(b, 2500, 2180, 100, 100, 'crate');
  S(b, 3300, 2140, 140, 140, 'crate');
  for (const x of [1000, 1900, 2700, 3500]) O(b, x, F - 14, 64, 'pad', { h: 14, v: 2300 });
  S(b, 3800, 460, W - 3800, F - 460, 'core', { seed: 71 });
  O(b, 4020, 300, 200, 'gantry');
  O(b, 4320, 300, 200, 'gantry');
  return {
    index: 3,
    id: 'm4',
    name: 'Map 4 · Robotics Foundry',
    W, H, F,
    tall: true,
    spawn: [80, 1200],
    exit: { x: 4520, y: 460 },
    bossZone: 3820,
    boss: { x: 4250, y: 460 },
    hq: { lx: 600, w: 320, h: 1000, dy: 520 },
    art: { near: 'cranes', backTopMin: 500, backTopRange: 1400 },
    route: [[80, 1180], [500, 1180], [900, 1180], [1500, 1180], [1720, 900], [2100, 800], [2600, 620], [3000, 800], [3500, 680], [3300, 560], [3550, 440], [3300, 320], [3900, 440], [4450, 440]],
    platforms: b.plats,
    backings: [{ x: 620, y: 300, w: 3160, h: F - 300, kind: 'foundry' }],
  };
}

function mapSpire(): NeoMap {
  const W = 2800, H = 4200, F = 4080;
  const b = makeBuild('cy5');
  S(b, 0, F, 900, H - F, 'terrace');
  S(b, 1900, F, W - 1900, H - F, 'terrace');
  S(b, 900, 3124, 1000, H - 3124, 'hqbody', { seed: 81 });
  O(b, 600, F - 14, 64, 'pad', { h: 14, v: 2300 });
  O(b, 2500, F - 14, 64, 'pad', { h: 14, v: 2900 });
  O(b, 700, 3960, 200, 'sill');
  O(b, 520, 3840, 180, 'sill');
  O(b, 720, 3720, 180, 'sill');
  O(b, 500, 3580, 180, 'letter', { ch: 'K' });
  O(b, 720, 3460, 160, 'letter', { ch: 'U' });
  O(b, 720, 3400, 160, 'gondola', { h: 16, move: { ax: 'y', a: 3400, b: 3100, sp: 60, pause: 1.4 } });
  O(b, 800, 3100, 100, 'sill');
  S(b, 900, 1000, 20, 2980 - 1000, 'wall');
  S(b, 1880, 1000, 20, 180, 'wall');
  S(b, 1880, 1300, 20, 2340 - 1300, 'wall');
  S(b, 1880, 2460, 20, 3124 - 2460, 'wall');
  S(b, 920, 3100, 960, 24, 'slab');
  S(b, 920, 2780, 180, 24, 'slab');
  S(b, 1220, 2780, 660, 24, 'slab');
  O(b, 1060, 2940, 150, 'desk');
  S(b, 920, 2460, 640, 24, 'slab');
  S(b, 1680, 2460, 200, 24, 'slab');
  O(b, 1520, 2620, 150, 'desk');
  S(b, 920, 2120, 960, 24, 'slab');
  S(b, 920, 1720, 960, 24, 'slab');
  O(b, 1900, 2460, 180, 'balcony');
  O(b, 2100, 2320, 220, 'halo');
  O(b, 2360, 2180, 200, 'halo');
  O(b, 2080, 2040, 160, 'letter', { ch: 'R' });
  O(b, 2300, 1900, 160, 'letter', { ch: 'O' });
  O(b, 2080, 1760, 220, 'halo');
  O(b, 1900, 1640, 160, 'gondola', { h: 16, move: { ax: 'y', a: 1640, b: 1300, sp: 55, pause: 1.4 } });
  S(b, 920, 1300, 960, 24, 'slab');
  O(b, 1380, 1160, 140, 'desk');
  S(b, 920, 1000, 440, 24, 'slab');
  S(b, 1460, 1000, 420, 24, 'slab');
  S(b, 1100, 630, 20, 1000 - 630, 'wall');
  S(b, 1680, 630, 20, 1000 - 630, 'wall');
  S(b, 1120, 800, 80, 24, 'slab');
  S(b, 1300, 800, 380, 24, 'slab');
  O(b, 1140, 900, 140, 'desk');
  O(b, 1400, 700, 140, 'desk');
  S(b, 700, 600, 660, 30, 'deck', { boss: true });
  S(b, 1460, 600, 840, 30, 'deck', { boss: true });
  O(b, 900, 430, 240, 'halo');
  O(b, 1660, 430, 240, 'halo');
  O(b, 1180, 300, 240, 'halo');
  O(b, 1500, 300, 240, 'halo');
  O(b, 1300, 170, 200, 'halo');
  return {
    index: 4,
    id: 'm5',
    name: 'Map 5 · HQ Spire Crown',
    W, H, F,
    tall: true,
    spawn: [300, F],
    exit: { x: 2200, y: 600 },
    bossZone: 900,
    boss: { x: 1560, y: 600 },
    hOff: 1600,
    art: { landmark: 'oni', nearTopMin: 2450, nearRange: 700, backTopMin: 3380, backTopRange: 420, high: true },
    route: [[300, 4060], [750, 3940], [600, 3820], [780, 3700], [580, 3560], [780, 3440], [800, 3120], [1200, 3080], [1100, 2900], [1400, 2760], [1580, 2600], [1700, 2440], [1990, 2440], [2200, 2300], [2450, 2160], [2150, 2020], [2380, 1880], [2180, 1740], [1980, 1620], [1980, 1320], [1450, 1280], [1450, 1000], [1200, 880], [1450, 700], [1500, 580], [1300, 420], [1400, 160]],
    platforms: b.plats,
    backings: [
      { x: 920, y: 1000, w: 960, h: 2124, kind: 'gang' },
      { x: 1120, y: 630, w: 560, h: 370, kind: 'tower' },
    ],
  };
}

export const NEO_MAPS: NeoMap[] = [mapSector7(), mapRooftopRun(), mapMegatower(), mapFoundry(), mapSpire()];

/** The four approved layers that are not drawn. They are dropped whole, not folded into a neighbour. */
export const NEO_DROPPED_LAYERS = [
  'Horizon smog + neon haze',
  'Holo billboards (corp eye, koi, geisha, ticker)',
  'Mist band (street steam / cloud deck / foundry smog)',
  'Interior cut-away rooms (furnished offices, noodle bar, server racks)',
] as const;

export const NEO_KEPT_LAYERS = [
  'Sky + drifting rain clouds + lightning',
  'Far skyline',
  'Colossal landmark (HQ spire, or the Oni hologram on map 5)',
  'Far districts',
  'Mid towers + flickering neon',
  'Sky traffic lanes',
  'Near structures (rooftops, trains, cranes, drones)',
  'Back wall facades',
  'Depth veil',
  'Playfield tiles',
  'Front A: cables, signs, pipes, girders',
  'Front B: rain streaks + neon bokeh',
] as const;
