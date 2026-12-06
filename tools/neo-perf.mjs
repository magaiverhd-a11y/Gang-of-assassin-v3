import puppeteer from 'puppeteer-core';

const room = Number(process.argv[2] || 5);
const url = `http://127.0.0.1:5173/?raid=cyberpunk_city&room=${room}&debug&mobile=0`;
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900'],
  defaultViewport: { width: 1400, height: 900 },
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', (err) => errors.push(err.message));
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__nocturneEngine?.status === 'PLAYING', { timeout: 20000 });
await new Promise((r) => setTimeout(r, 600));

const audit = await page.evaluate(() => {
  const eng = window.__nocturneEngine;
  const s = eng.currentStage;
  const bad = [];
  for (const p of s.platforms) {
    if (p.w <= 0 || p.h <= 0) bad.push(['size', p.id]);
    if (p.x < -1 || p.y < -1) bad.push(['neg', p.id, p.x, p.y]);
    if (p.x + p.w > s.worldWidth + 2) bad.push(['pastW', p.id]);
    if (p.y + p.h > s.worldHeight + 2) bad.push(['pastH', p.id, p.y, p.h]);
    if (!p.neoKind) bad.push(['nokind', p.id]);
  }
  const door = eng.interactables.find((it) => it.kind === 'exit_door');
  const under = (x, y) => s.platforms.some((p) => x >= p.x - 4 && x <= p.x + p.w + 4 && Math.abs(y - p.y) < 20);
  return {
    name: s.name,
    plats: s.platforms.length,
    bad: bad.slice(0, 12),
    door: door && { x: Math.round(door.x), y: Math.round(door.y), on: under(door.x, door.y) },
    spawnOn: under(eng.player.x, eng.player.y),
    scale: (eng.effectiveTuning || eng.tuning).playerScale,
    enemyScale: (eng.effectiveTuning || eng.tuning).enemyScale,
    foes: eng.enemies.length,
    foeSample: eng.enemies.map((e) => e.type),
  };
});
console.log('AUDIT', JSON.stringify(audit));

await page.evaluate(() => {
  window.__frames = [];
  let last = performance.now();
  const loop = (t) => {
    window.__frames.push(t - last);
    last = t;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
});
await page.keyboard.down('ArrowRight');
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 2500));
await page.keyboard.up('Space');
await new Promise((r) => setTimeout(r, 400));
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 2500));
await page.keyboard.up('Space');
await page.keyboard.up('ArrowRight');
await page.keyboard.down('ArrowLeft');
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 2000));
await page.keyboard.up('Space');
await page.keyboard.up('ArrowLeft');
await new Promise((r) => setTimeout(r, 300));

const result = await page.evaluate(() => {
  const frames = window.__frames.slice(8);
  frames.sort((a, b) => a - b);
  const sum = frames.reduce((a, b) => a + b, 0);
  const p = (q) => frames[Math.min(frames.length - 1, Math.floor(q * (frames.length - 1)))];
  const eng = window.__nocturneEngine;
  return {
    n: frames.length,
    avg: sum / frames.length,
    p95: p(0.95),
    worst: frames[frames.length - 1],
    px: Math.round(eng.player.x),
    py: Math.round(eng.player.y),
    on: eng.player.onGround,
    status: eng.status,
  };
});
console.log('PERF', JSON.stringify(result));
console.log('ERRORS', errors.slice(0, 8));
await page.screenshot({ path: `/tmp/neo-walk-${room}.png` });
await browser.close();
