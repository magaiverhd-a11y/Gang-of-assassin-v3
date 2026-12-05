# Exports the 10 mockup enemies (src-enemies-v1 / mockups/enemies-mockup-v1-frost.html) into one sprite atlas + glow atlas + meta JSON.
import asyncio, base64, json, sys
from playwright.async_api import async_playwright
OUT = sys.argv[1]
JS = r"""
(() => {
  const rows = ['idle','move','attack','hit','death'];
  const metas = []; let CW = 0, CH = 0;
  for (const e of ENEMIES) for (const a of rows) for (const f of e.fr[a]) { CW = Math.max(CW, f.w + 4); CH = Math.max(CH, f.h + 4); }
  const maxCols = 6;
  const AW = CW * maxCols, AH = CH * rows.length * ENEMIES.length;
  const mk = () => { const c = document.createElement('canvas'); c.width = AW; c.height = AH; return c; };
  const A = mk(), G = mk(), ax = A.getContext('2d'), gx = G.getContext('2d');
  ENEMIES.forEach((e, ei) => {
    const m = { id: e.id, name: e.name, stage: e.stage, kind: e.type, hp: e.hp, W: e.W, H: e.H, fly: e.fly || 0, sink: e.sink || 0, death: e.death, fps: e.fps, n: {}, bbox: e.bbox, note: e.note, tip: e.tip, frames: {} };
    rows.forEach((a, ri) => {
      m.n[a] = e.fr[a].length; m.frames[a] = [];
      e.fr[a].forEach((f, k) => {
        const x = k * CW + 2, y = (ei * rows.length + ri) * CH + 2;
        ax.drawImage(f.c, x, y);
        if (f.g) gx.drawImage(f.g, x - 2, y - 2);
        m.frames[a].push({ x, y, w: f.w, h: f.h, ox: f.ox || 0, oy: f.oy || 0, g: f.g ? 1 : 0 });
      });
    });
    metas.push(m);
  });
  return { atlas: A.toDataURL('image/png'), glow: G.toDataURL('image/png'), metas, CW, CH, AW, AH };
})()
"""
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
        pg = await b.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///workspace/game-bg/mockups/enemies-mockup-v1-frost.html')
        await pg.wait_for_function('window.__eready', timeout=60000)
        d = await pg.evaluate(JS)
        open(OUT + '/atlas.png', 'wb').write(base64.b64decode(d['atlas'].split(',')[1]))
        open(OUT + '/glow.png', 'wb').write(base64.b64decode(d['glow'].split(',')[1]))
        json.dump({'metas': d['metas'], 'CW': d['CW'], 'CH': d['CH'], 'AW': d['AW'], 'AH': d['AH']}, open(OUT + '/meta.json', 'w'))
        print('ok', d['AW'], d['AH'], len(d['metas']), errs)
        await b.close()
asyncio.run(main())
