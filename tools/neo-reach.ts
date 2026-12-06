import { CV_GRAVITY, CV_JUMP_FORCE } from '../src/game/castlevaniaFeel';
import { NEO_MAPS, type NeoMap } from '../src/game/neoTokyo/neoTokyoMaps';

const single = (CV_JUMP_FORCE * CV_JUMP_FORCE) / (2 * CV_GRAVITY);
const second = ((CV_JUMP_FORCE * 0.94) ** 2) / (2 * CV_GRAVITY);
const JUMP = single + second - 12;
const HREACH = 150;
const WALK = 40;

interface Node { id: string; x: number; y: number; w: number; kind: string; pad?: number }

function hgap(a: Node, b: Node): number {
  const aR = a.x + a.w;
  const bR = b.x + b.w;
  if (aR < b.x) return b.x - aR;
  if (bR < a.x) return a.x - bR;
  return 0;
}

function link(a: Node, b: Node): string | null {
  const gap = hgap(a, b);
  const up = a.y - b.y;
  if (Math.abs(up) <= 10 && gap <= WALK) return 'walk';
  if (up > 10 && up <= JUMP && gap <= HREACH) return 'jump';
  if (up < -10 && up >= -480 && gap <= HREACH) return 'drop';
  if (a.pad && up > 10 && up <= a.pad && gap <= 90) return 'pad';
  return null;
}

function nodesOf(map: NeoMap): Node[] {
  const out: Node[] = [];
  for (const p of map.platforms) {
    if (p.neoKind === 'wall' || p.w < 36) continue;
    const padH = p.launchVy ? (p.launchVy * p.launchVy) / (2 * CV_GRAVITY) : 0;
    if (p.neoMove) {
      const m = p.neoMove;
      if (m.axis === 'y') {
        out.push({ id: p.id + ':a', x: p.x, y: m.a, w: p.w, kind: p.neoKind || '' });
        out.push({ id: p.id + ':b', x: p.x, y: m.b, w: p.w, kind: p.neoKind || '' });
      } else {
        out.push({ id: p.id + ':a', x: m.a, y: p.y, w: p.w, kind: p.neoKind || '' });
        out.push({ id: p.id + ':b', x: m.b, y: p.y, w: p.w, kind: p.neoKind || '' });
      }
      continue;
    }
    out.push({ id: p.id, x: p.x, y: p.y, w: p.w, kind: p.neoKind || '', pad: padH || undefined });
  }
  return out;
}

function contains(n: Node, x: number, y: number): boolean {
  return x >= n.x - 20 && x <= n.x + n.w + 20 && Math.abs(n.y - y) <= 24;
}

for (const map of NEO_MAPS) {
  const nodes = nodesOf(map);
  const spawn = nodes.find((n) => contains(n, map.spawn[0], map.spawn[1]));
  const exit = nodes.find((n) => contains(n, map.exit.x, map.exit.y) && (n.kind === 'precinct' || n.kind === 'helipad' || n.kind === 'core' || n.kind === 'deck' || n.kind === 'terrace' || Math.abs(n.y - map.exit.y) < 8));
  const start = nodes.findIndex((n) => n === spawn);
  const seen = new Set<number>();
  const q = [start];
  if (start < 0) {
    console.log(map.id, 'SPAWN NOT ON A FLOOR', map.spawn);
    continue;
  }
  seen.add(start);
  while (q.length) {
    const i = q.pop()!;
    for (let j = 0; j < nodes.length; j++) {
      if (seen.has(j)) continue;
      if (link(nodes[i], nodes[j])) {
        seen.add(j);
        q.push(j);
      }
    }
    // movers connect their own endpoints
    const id = nodes[i].id.replace(/:[ab]$/, '');
    if (nodes[i].id.endsWith(':a') || nodes[i].id.endsWith(':b')) {
      for (let j = 0; j < nodes.length; j++) {
        if (seen.has(j)) continue;
        if (nodes[j].id.replace(/:[ab]$/, '') === id) {
          seen.add(j);
          q.push(j);
        }
      }
    }
  }
  const exitIdx = nodes.findIndex((n) => n === exit);
  const reachedExit = exitIdx >= 0 && seen.has(exitIdx);
  const missed = nodes.filter((_, i) => !seen.has(i)).slice(0, 8).map((n) => `${n.kind}@${n.x | 0},${n.y | 0}`);
  console.log(
    map.id,
    `jump≈${JUMP | 0}`,
    `nodes ${nodes.length}`,
    `reached ${seen.size}`,
    `spawn ${spawn ? 'ok' : 'MISSING'}`,
    `exit ${exit ? `${exit.kind}@${exit.y}` : 'MISSING'} ${reachedExit ? 'REACHABLE' : 'UNREACHABLE'}`,
    missed.length ? `sample-unreached ${missed.join(' | ')}` : ''
  );
}
