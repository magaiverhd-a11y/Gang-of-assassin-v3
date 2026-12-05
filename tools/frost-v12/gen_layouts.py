#!/usr/bin/env python3
"""Frost Warden layout v12 generator: taller outdoor floors (climb up), deeper indoor floors (descend like mines).
Writes src/game/frostV12/frostLayoutsV12.data.ts, a reachability report and minimap PNGs.
Physics (DEFAULT_TUNING): jumpForce 548, gravity 1380 -> single-jump apex ~108px; we only allow rises <= 100px
(no double jump assumed), gaps <= 150 - rise/2 when going up, <= 200 when level/down. Player 28x52."""
import json, os, sys
from collections import deque
OUT_TS = sys.argv[1] if len(sys.argv) > 1 else 'frostLayoutsV12.data.ts'
SHOTS = sys.argv[2] if len(sys.argv) > 2 else '.'
RISE, PH, PW = 100, 56, 28

class L:
    def __init__(s, idx, W, H, floorY, spawn, name):
        s.idx, s.W, s.H, s.floorY, s.spawn, s.name = idx, W, H, floorY, spawn, name
        s.P = []; s.n = 0; s.enemy = []; s.inter = {}; s.torch = []; s.hide = []; s.secret = []; s.decal = []; s.cue = None
        s.P.append(dict(id='wall-left', x=-40, y=0, w=40, h=H, style='pillar'))
        s.P.append(dict(id='wall-right', x=W, y=0, w=40, h=H, style='pillar'))
    def _id(s, k): s.n += 1; return f'fw12-{s.idx+1}-{k}{s.n}'
    def solid(s, x0, x1, top, bot=None, style='stone'):
        bot = s.H if bot is None else bot
        s.P.append(dict(id=s._id('s'), x=x0, y=top, w=x1 - x0, h=bot - top, style=style)); return s
    def ledge(s, x, y, w, style='timber'):
        s.P.append(dict(id=s._id('l'), x=x, y=y, w=w, h=18, oneWay=True, style=style)); return s
    def ledges(s, pts, style='timber'):
        for x, y, w in pts: s.ledge(x, y, w, style)
        return s
    def stairs(s, x0, top0, n, dx, dy, thin=False, bot=None):
        for i in range(n):
            t = top0 + dy * (i + 1)
            if thin: s.ledge(x0 + dx * i, t, dx + 6, 'bridge')
            else: s.solid(x0 + dx * i, x0 + dx * (i + 1), t, bot)
        return s
    def foe(s, x, y, r=120): s.enemy.append(dict(x=x, y=y, r=r)); return s
    def it(s, kind, x, y): s.inter.setdefault(kind, []).append(dict(x=x, y=y)); return s

# ---------------------------------------------------------------- floor 1: tundra arrival (outside, climbs up)
def floor1():
    G = 1560; f = L(0, 6400, 1900, G, (120, G), 'I · Tundra Arrival')
    f.solid(0, 1300, G).solid(1300, 2100, G - 60).solid(2100, 3000, G).solid(3000, 3500, G - 80).solid(3500, 5400, G)
    f.solid(5400, 6400, G, style='boss_floor')
    # upper route A: ruin steps -> cliff path -> high spur
    f.ledges([(470, G - 90, 150), (660, G - 170, 150), (850, G - 250, 150), (1040, G - 330, 160), (1230, G - 410, 260),
              (1540, G - 460, 300), (1900, G - 520, 260), (2240, G - 500, 300), (2620, G - 440, 240)])
    f.ledges([(2000, G - 600, 120), (2160, G - 680, 120), (1990, G - 760, 140), (2170, G - 840, 220)], 'rafter')
    # upper route B: from the mesa up the wind-cut cliff to the overlook and summit
    f.ledges([(3060, G - 160, 150), (3250, G - 240, 160), (3460, G - 320, 160), (3680, G - 400, 180), (3900, G - 480, 200),
              (4140, G - 560, 320), (4510, G - 560, 340), (4900, G - 480, 200), (5150, G - 400, 160)])
    f.ledges([(4300, G - 650, 140), (4480, G - 730, 160), (4690, G - 810, 220)], 'rafter')
    for x, y, r in [(760, G, 140), (1600, G - 60, 160), (2500, G, 160), (3250, G - 80, 140), (3800, G, 160), (4500, G, 170),
                    (5050, G, 150), (1650, G - 460, 110), (2350, G - 500, 110), (3730, G - 400, 60), (4600, G - 560, 120),
                    (2250, G - 840, 70), (4300, G - 560, 100), (1100, G, 120)]:
        f.foe(x, y, r)
    f.boss = (5900, G)
    f.it('brazier', 210, G).it('chest', 2260, G - 840).it('upgrade_altar', 2700, G).it('fountain', 5480, G).it('exit_door', 6300, G)
    f.it('chest', 4780, G - 810).it('chest', 1680, G - 460)
    f.torch += [(180, G - 105), (1400, G - 165), (2600, G - 105), (3300, G - 185), (4300, G - 105), (5560, G - 125), (6000, G - 125)]
    f.hide += [(560, G), (3700, G)]
    f.secret += [dict(x=26, y=G - 86, w=36, h=86, hp=2), dict(x=2350, y=G - 840 - 76, w=36, h=76, hp=2, rewardRelic=True)]
    f.decal += [('frozen_body', 980, G), ('frozen_body', 3420, G - 80), ('claw', 2950, G - 10), ('banner', 4300, G - 560)]
    f.cue = dict(kind='colossi', x=6150, par=0.35)
    return f

# ---------------------------------------------------------------- floor 2: buried city (outside, climbs higher)
def floor2():
    G = 1660; f = L(1, 6600, 2000, G, (120, G), 'II · The Buried City')
    f.solid(0, 900, G).solid(900, 1100, G - 60).solid(1100, 1700, G - 120).solid(1700, 2400, G - 60).solid(2400, 3200, G)
    f.solid(3200, 4400, G - 80).solid(4400, 5500, G).solid(5500, 6600, G, style='boss_floor')
    # rooftops -> aqueduct -> statue shoulders -> high terrace
    f.ledges([(300, G - 90, 160), (500, G - 170, 160), (700, G - 250, 160), (900, G - 330, 200), (1150, G - 410, 200),
              (1400, G - 490, 240), (1690, G - 540, 1000), (2740, G - 610, 170), (2960, G - 690, 170), (3180, G - 770, 200),
              (3430, G - 850, 170), (3640, G - 920, 260), (3960, G - 840, 220), (4230, G - 760, 200), (4480, G - 680, 300),
              (4830, G - 600, 200), (5080, G - 520, 200), (5320, G - 440, 150)], 'bridge')
    # side climb from the lower streets up to the aqueduct
    f.ledges([(2480, G - 90, 140), (2660, G - 170, 140), (2480, G - 250, 140), (2660, G - 330, 140), (2480, G - 410, 140), (2560, G - 490, 120)], 'timber')
    # a buried dome to stand on in the streets
    f.solid(3560, 3820, G - 180, G - 80).ledges([(3420, G - 140, 130)], 'timber')
    for x, y, r in [(700, G, 160), (1400, G - 120, 200), (2000, G - 60, 200), (2800, G, 200), (3400, G - 80, 120), (4000, G - 80, 200),
                    (4900, G, 200), (2100, G - 540, 300), (3700, G - 920, 90), (4600, G - 680, 120), (1250, G - 410, 70),
                    (3680, G - 180, 90), (5200, G, 150), (2560, G - 490, 40)]:
        f.foe(x, y, r)
    f.boss = (6050, G)
    f.it('brazier', 210, G).it('chest', 3760, G - 920).it('upgrade_altar', 3000, G).it('fountain', 5580, G).it('exit_door', 6500, G)
    f.it('chest', 3700, G - 180).it('chest', 2600, G - 540)
    f.torch += [(180, G - 105), (1300, G - 225), (2700, G - 105), (3500, G - 185), (4600, G - 105), (5650, G - 125), (6200, G - 125)]
    f.hide += [(520, G), (4700, G)]
    f.secret += [dict(x=26, y=G - 86, w=36, h=86, hp=2), dict(x=3860, y=G - 920 - 76, w=36, h=76, hp=2, rewardRelic=True)]
    f.decal += [('claw', 1695, G - 130), ('frozen_body', 2300, G - 60), ('frozen_body', 4200, G - 80), ('claw', 4395, G - 90), ('banner', 3700, G - 920)]
    f.cue = dict(kind='citywall', x=6200, par=0.6)
    return f

# ---------------------------------------------------------------- floor 3: frozen halls (inside, descends)
def floor3():
    E, D = 860, 1960; f = L(2, 6700, 2500, D, (120, E), 'III · Halls of the Frozen Kings')
    f.solid(0, 1400, E)
    f.stairs(1400, E, 6, 80, 60)                    # grand stair down to the lower hall (1880 -> 1220)
    f.solid(1880, 3000, E + 380)                    # lower hall B, floor 1240
    f.solid(1950, 2900, E + 140, E + 220)           # B ceiling / mid walkway (top 1000)
    f.ledges([(1420, E - 80, 200), (1680, E - 120, 240), (2000, E - 120, 300), (2360, E - 120, 260), (2680, E - 160, 260)], 'rafter')  # upper gallery
    # shaft down to the mine tunnels
    f.ledges([(3030, E + 400, 110), (3170, E + 410, 110)], 'bridge')   # cross the shaft at hall level
    f.ledges([(3060, E + 520, 120), (3180, E + 640, 100)], 'bridge')   # rungs inside the shaft
    f.solid(3300, 4600, E + 440, E + 580)           # tunnel ceiling = upper tunnel walkway (top 1300)
    f.solid(3000, 3900, E + 740, E + 840)           # tunnel C floor 1600 (left part)
    f.solid(4050, 4800, E + 740, E + 840)           # tunnel C floor 1600 (right part), hole 3900-4050 drops to D
    f.solid(3000, 3600, E + 840)                    # rock under the left tunnel
    f.stairs(4800, E + 740, 6, 80, 60, thin=True)   # scaffold stairs down to the deep level (to 1960)
    f.solid(3600, 5400, D)                          # deep mine level D
    f.solid(5400, 6700, D, style='boss_floor')
    f.ledges([(4300, E + 600, 120), (4560, E + 560, 100)], 'timber')
    f.ledges([(5560, D - 100, 220), (5980, D - 100, 220), (5770, D - 195, 260)], 'rafter')
    for x, y, r in [(700, E, 160), (1100, E, 120), (2300, E + 380, 200), (2700, E + 380, 120), (2400, E + 140, 160), (2100, E - 120, 110),
                    (3500, E + 740, 150), (3800, E + 440, 200), (4300, E + 740, 160), (4400, E + 440, 120), (4000, D, 160), (4700, D, 200),
                    (5150, D, 150), (2800, E - 160, 90)]:
        f.foe(x, y, r)
    f.boss = (5900, D)
    f.it('brazier', 210, E).it('chest', 2780, E - 160).it('upgrade_altar', 2500, E + 380).it('fountain', 5470, D).it('exit_door', 6300, D)
    f.it('chest', 3700, D).it('chest', 4500, E + 440)
    f.torch += [(200, E - 105), (1000, E - 105), (2100, E + 275), (2700, E + 275), (3400, E + 635), (4400, E + 635), (4200, D - 105), (5000, D - 105), (5600, D - 125), (6100, D - 125)]
    f.hide += [(500, E), (3200, E + 740)]
    f.secret += [dict(x=26, y=E - 86, w=36, h=86, hp=2), dict(x=2900, y=E - 160 - 76, w=36, h=76, hp=2, rewardRelic=True)]
    f.decal += [('frozen_body', 600, E), ('claw', 1945, E + 300), ('frozen_body', 2600, E + 380), ('claw', 3295, E + 560), ('claw', 3298, E + 700),
                ('redglow', 4300, D), ('frozen_body', 4500, D), ('claw', 5390, D - 30)]
    f.cue = dict(kind='maw', x=6310, par=1.0)
    return f

# ---------------------------------------------------------------- floor 4: the lair (inside, descends deepest)
def floor4():
    E, D = 860, 2300; f = L(3, 6800, 2800, D, (120, E), 'IV · The Creature\'s Lair')
    f.solid(0, 1100, E, E + 140)                    # entry ledge A (hollow below)
    f.solid(0, 700, E + 140)                        # rock under entry
    f.ledge(1100, E, 600, 'bridge')                 # rib bridge over the chasm (upper route)
    f.ledges([(1700, E, 260), (2020, E - 60, 200), (2280, E - 100, 220)], 'rafter')
    f.solid(1000, 1500, E + 440, E + 540)           # cavern floor B (1300), hole 1500-1640 drops to C
    f.solid(1640, 2600, E + 440, E + 540)
    f.solid(700, 2600, E + 940, E + 1040)           # lower cave C (1800)
    f.solid(700, 2600, E + 1040)                    # rock under C
    f.ledges([(1300, E + 860, 140), (2100, E + 860, 160)], 'timber')
    # the great shaft (2600-2800) down to the deep tunnel, with ice ledges
    f.ledges([(2620, E + 640, 110), (2700, E + 840, 100), (2620, E + 1040, 110)], 'bridge')
    f.solid(2800, 4600, E + 1120, E + 1260)         # deep tunnel ceiling = upper tunnel walkway (top 1980)
    f.solid(2600, 5400, D)                          # deep level D (2300)
    f.solid(5400, 6800, D, style='boss_floor')
    f.ledges([(4700, D - 120, 180), (4960, D - 210, 200), (5180, D - 120, 140)], 'rafter')
    f.ledges([(5560, D - 100, 220), (5980, D - 100, 220), (5770, D - 195, 260)], 'rafter')
    for x, y, r in [(600, E, 160), (1300, E, 150), (1900, E, 110), (1200, E + 440, 150), (2100, E + 440, 200), (1100, E + 940, 200),
                    (1900, E + 940, 200), (3200, D, 200), (3800, D, 200), (4300, D, 160), (3400, E + 1120, 200), (4200, E + 1120, 200),
                    (5000, D, 150), (2330, E - 100, 80)]:
        f.foe(x, y, r)
    f.boss = (5900, D)
    f.it('brazier', 210, E).it('chest', 2380, E - 100).it('upgrade_altar', 1800, E + 940).it('fountain', 5470, D).it('exit_door', 6300, D)
    f.it('chest', 800, E + 940).it('chest', 5060, D - 210).it('chest', 4450, E + 1120)
    f.torch += [(200, E - 105), (1300, E + 335), (2200, E + 335), (1000, E + 835), (2300, E + 835), (3300, D - 105), (4300, D - 105), (5600, D - 125), (6100, D - 125)]
    f.hide += [(400, E), (3600, D)]
    f.secret += [dict(x=26, y=E - 86, w=36, h=86, hp=2), dict(x=2460, y=E - 100 - 76, w=36, h=76, hp=2, rewardRelic=True)]
    f.decal += [('claw', 995, E + 300), ('frozen_body', 1800, E + 440), ('redglow', 1400, E + 940), ('claw', 2795, E + 900), ('claw', 2598, E + 700),
                ('frozen_body', 3600, D), ('redglow', 3900, D), ('redglow', 4500, D), ('redglow', 5200, D), ('frozen_body', 4100, E + 1120)]
    f.cue = dict(kind='lakemouth', x=6330, par=1.0)
    f.tremor = True
    return f

FLOORS = [floor1(), floor2(), floor3(), floor4()]
# floor 5: keep the lake arena, add an upper route (added on top of the original room at runtime)
UPPER5 = [(470, 430, 150), (640, 360, 140), (800, 300, 120), (960, 300, 120), (1100, 360, 140), (1260, 430, 150)]

# ---------------------------------------------------------------- reachability check
def segs(f):
    solids = [p for p in f.P if not p.get('oneWay')]
    out = []
    for p in f.P:
        if p['id'].startswith('wall-'): continue
        x0, x1, y = p['x'], p['x'] + p['w'], p['y']
        cuts = []
        for b in solids:
            if b is p: continue
            if b['y'] < y and b['y'] + b['h'] > y - PH and b['x'] < x1 and b['x'] + b['w'] > x0: cuts.append((b['x'], b['x'] + b['w']))
        parts = [(x0, x1)]
        for a, c in cuts:
            np = []
            for u, v in parts:
                if c <= u or a >= v: np.append((u, v)); continue
                if a > u: np.append((u, a))
                if c < v: np.append((c, v))
            parts = np
        for u, v in parts:
            if v - u >= PW + 4: out.append(dict(x0=u, x1=v, y=y, one=bool(p.get('oneWay')), pid=p['id']))
    # merge touching same-height segments
    out.sort(key=lambda s: (s['y'], s['x0']))
    m = []
    for s in out:
        if m and m[-1]['y'] == s['y'] and abs(m[-1]['x1'] - s['x0']) <= 1 and m[-1]['one'] == s['one']: m[-1]['x1'] = max(m[-1]['x1'], s['x1'])
        else: m.append(dict(s))
    return m, solids

def blocked(solids, xa, xb, ya, yb, ignore=()):
    xa, xb = min(xa, xb), max(xa, xb); ya, yb = min(ya, yb), max(ya, yb)
    for b in solids:
        if b['id'] in ignore or b['id'].startswith('wall-'): continue
        if b['x'] < xb and b['x'] + b['w'] > xa and b['y'] < yb and b['y'] + b['h'] > ya: return True
    return False

def graph(f):
    S, solids = segs(f); n = len(S); adj = [set() for _ in range(n)]
    for i, a in enumerate(S):
        for j, b in enumerate(S):
            if i == j: continue
            rise = a['y'] - b['y']
            gap = max(0, b['x0'] - a['x1'], a['x0'] - b['x1'])
            if rise > 0:  # jump up
                if rise > RISE or gap > 150 - rise * .5: continue
                if gap == 0 and not b['one']:
                    # solid step: need to stand beside it (a must extend outside b)
                    if a['x0'] >= b['x0'] and a['x1'] <= b['x1']: continue
                # take-off point on a, landing point on b
                if gap > 0: xa, xb = (a['x1'], b['x0']) if b['x0'] >= a['x1'] else (a['x0'], b['x1'])
                else:
                    ov0, ov1 = max(a['x0'], b['x0']), min(a['x1'], b['x1'])
                    xa = xb = (ov0 + ov1) / 2 if b['one'] else (b['x0'] - 2 if a['x0'] < b['x0'] else b['x1'] + 2)
                if blocked(solids, xa - 14, xb + 14, b['y'] - PH - 10, a['y'] - PH, ignore=(a['pid'], b['pid'])): continue
                adj[i].add(j)
            else:  # walk off / drop down (or level jump)
                drop = -rise
                reach = 200 if drop < 40 else min(420, 140 + drop * .45)
                if gap > reach: continue
                if gap == 0 and drop == 0:
                    if abs(a['x1'] - b['x0']) <= 2 or abs(b['x1'] - a['x0']) <= 2: adj[i].add(j)
                    continue
                # leaving point: an edge of a facing b
                if b['x1'] <= a['x0'] + 1 or b['x0'] >= a['x1'] - 1 or gap > 0:
                    edge = a['x0'] if b['x1'] <= a['x0'] + 1 or (gap > 0 and b['x1'] <= a['x0']) else a['x1']
                    target = min(max(edge, b['x0'] + 16), b['x1'] - 16)
                    ystart = a['y'] - (min(RISE, 60) if gap > 60 else 0)
                    if blocked(solids, edge, target, ystart - PH, b['y'] - 2, ignore=(a['pid'], b['pid'])): continue
                    adj[i].add(j)
                else:
                    # b lies below a's span: reachable only by dropping through a one-way a or walking off an edge
                    if a['one']:
                        ov0, ov1 = max(a['x0'], b['x0']), min(a['x1'], b['x1'])
                        mid = (ov0 + ov1) / 2
                        if not blocked(solids, mid - 14, mid + 14, a['y'] + 18, b['y'] - 2, ignore=(a['pid'], b['pid'])): adj[i].add(j)
                    for edge, inside in ((a['x0'], b['x0'] < a['x0']), (a['x1'], b['x1'] > a['x1'])):
                        if not inside: continue
                        target = min(max(edge + (-20 if edge == a['x0'] else 20), b['x0'] + 16), b['x1'] - 16)
                        if not blocked(solids, edge - (30 if edge == a['x0'] else 0), edge + (30 if edge == a['x1'] else 0), a['y'] - PH + 6, b['y'] - 2, ignore=(a['pid'], b['pid'])):
                            adj[i].add(j); break
    return S, adj

def seg_at(S, x, y):
    best = None
    for i, s in enumerate(S):
        if s['x0'] - 2 <= x <= s['x1'] + 2 and abs(s['y'] - y) <= 2: best = i
    return best

def check(f):
    S, adj = graph(f)
    st = seg_at(S, *f.spawn); ex = seg_at(S, f.inter['exit_door'][0]['x'], f.inter['exit_door'][0]['y'])
    seen = {st}; q = deque([st])
    while q:
        u = q.popleft()
        for v in adj[u]:
            if v not in seen: seen.add(v); q.append(v)
    radj = [set() for _ in S]
    for u in range(len(S)):
        for v in adj[u]: radj[v].add(u)
    back = {ex}; q = deque([ex])
    while q:
        u = q.popleft()
        for v in radj[u]:
            if v not in back: back.add(v); q.append(v)
    unreach = [S[i] for i in range(len(S)) if i not in seen]
    dead = [S[i] for i in seen if i not in back]
    pts = [('foe', e['x'], e['y']) for e in f.enemy] + [(k, p['x'], p['y']) for k, v in f.inter.items() for p in v]
    badpts = [p for p in pts if seg_at(S, p[1], p[2]) is None or seg_at(S, p[1], p[2]) not in seen]
    return dict(segments=len(S), start=st, exit=ex, exit_reachable=ex in seen, unreachable=[(s['x0'], s['x1'], s['y']) for s in unreach],
                dead_ends=[(s['x0'], s['x1'], s['y']) for s in dead], bad_points=badpts), S, seen, back

def minimap(f, S, seen, back, path):
    from PIL import Image, ImageDraw, ImageFont
    k = 0.16; Wd, Hd = int(f.W * k) + 20, int(f.H * k) + 60
    im = Image.new('RGB', (Wd, Hd), (8, 12, 24)); d = ImageDraw.Draw(im)
    try: fnt = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 15); sm = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 11)
    except Exception: fnt = sm = ImageFont.load_default()
    T = lambda x, y: (10 + x * k, 50 + y * k)
    d.text((10, 8), f'Frost Warden v12 layout - floor {f.idx+1}: {f.name}  ({f.W}x{f.H})', fill=(230, 236, 250), font=fnt)
    d.text((10, 28), 'green = reachable walkway   red = unreachable   orange = cannot reach exit   dots: red foe, yellow chest, cyan door, white start, magenta cue', fill=(150, 165, 200), font=sm)
    for p in f.P:
        if p['id'].startswith('wall-'): continue
        x0, y0 = T(p['x'], p['y']); x1, y1 = T(p['x'] + p['w'], p['y'] + p['h'])
        if p.get('oneWay'): d.rectangle([x0, y0, x1, y0 + 2], fill=(120, 140, 190))
        else: d.rectangle([x0, y0, x1, y1], fill=(46, 58, 92) if p['style'] != 'boss_floor' else (70, 46, 80))
    for i, s in enumerate(S):
        col = (90, 230, 120) if i in seen and i in back else ((240, 150, 60) if i in seen else (240, 60, 60))
        a = T(s['x0'], s['y']); b = T(s['x1'], s['y']); d.line([a[0], a[1] - 1, b[0], b[1] - 1], fill=col, width=2)
    for e in f.enemy:
        x, y = T(e['x'], e['y']); d.ellipse([x - 3, y - 7, x + 3, y - 1], fill=(240, 70, 80))
    bx, by = T(*f.boss); d.rectangle([bx - 6, by - 14, bx + 6, by - 1], fill=(255, 40, 60)); d.text((bx - 14, by - 28), 'BOSS', fill=(255, 120, 130), font=sm)
    for kind, v in f.inter.items():
        for p in v:
            x, y = T(p['x'], p['y']); c = {'chest': (250, 210, 80), 'exit_door': (80, 220, 255), 'fountain': (120, 180, 255), 'brazier': (255, 140, 60), 'upgrade_altar': (200, 140, 255)}.get(kind, (255, 255, 255))
            d.rectangle([x - 3, y - 8, x + 3, y - 1], fill=c)
    x, y = T(*f.spawn); d.polygon([(x, y - 12), (x - 5, y - 2), (x + 5, y - 2)], fill=(255, 255, 255)); d.text((x + 6, y - 16), 'START', fill=(255, 255, 255), font=sm)
    for kind, x, y in f.decal:
        X, Y = T(x, y); d.text((X - 3, Y - 14), {'claw': '/', 'frozen_body': 'B', 'redglow': '*', 'banner': 'F'}[kind], fill=(220, 120, 255), font=sm)
    if f.cue:
        X, Y = T(f.cue['x'], f.floorY); d.text((X - 60, Y - 70), 'cue: ' + f.cue['kind'], fill=(240, 120, 255), font=sm)
    im.save(path)

report = {}
data = []
for f in FLOORS:
    r, S, seen, back = check(f)
    report[f.idx + 1] = r
    minimap(f, S, seen, back, os.path.join(SHOTS, f'frost-v12-floor{f.idx+1}-overview.png'))
    data.append(dict(idx=f.idx, name=f.name, W=f.W, H=f.H, floorY=f.floorY, spawnX=f.spawn[0], spawnY=f.spawn[1], refY=f.spawn[1],
                     bossZoneStartX=next(p['x'] for p in f.P if p['style'] == 'boss_floor') - 20, exitDoorX=f.inter['exit_door'][0]['x'],
                     platforms=f.P, enemy=f.enemy, boss=dict(x=f.boss[0], y=f.boss[1]), inter=f.inter,
                     torches=[dict(x=x, y=y, phase=round((i * 1.37) % 6.28, 2)) for i, (x, y) in enumerate(f.torch)],
                     hiding=[dict(x=x, y=y) for x, y in f.hide], secret=f.secret, decals=[dict(kind=k, x=x, y=y) for k, x, y in f.decal],
                     cue=f.cue, tremor=getattr(f, 'tremor', False), outdoor=f.idx < 2))
ts = ('// AUTO-GENERATED by tools/frost-v12/gen_layouts.py (Frost Warden layout v12 TEST). Do not edit by hand.\n'
      'export const FROST_V12_LAYOUTS: any[] = ' + json.dumps(data) + ';\n'
      'export const FROST_V12_UPPER5: Array<[number, number, number]> = ' + json.dumps(UPPER5) + ';\n')
open(OUT_TS, 'w').write(ts)
json.dump(report, open(os.path.join(SHOTS, 'frost-v12-reachability.json'), 'w'), indent=1)
for k, r in report.items():
    print(k, 'segs', r['segments'], 'exit_reachable', r['exit_reachable'], 'unreach', r['unreachable'], 'dead', r['dead_ends'], 'badpts', r['bad_points'])
