import puppeteer from 'puppeteer-core';

const room = Number(process.argv[2] || 1);
const url = `http://127.0.0.1:5173/?raid=cyberpunk_city&room=${room}&debug&mobile=0`;
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1280,800'],
  defaultViewport: { width: 1280, height: 800 },
});
const page = await browser.newPage();
const logs = [];
page.on('console', (msg) => logs.push(`${msg.type()}: ${msg.text()}`));
page.on('pageerror', (err) => logs.push(`PAGEERROR: ${err.message}`));
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise((r) => setTimeout(r, 4500));
const state = await page.evaluate(() => {
  const eng = window.__nocturneEngine;
  if (!eng) return { missing: true };
  const s = eng.currentStage;
  const p = eng.player;
  const t = eng.effectiveTuning || eng.tuning;
  const foes = (eng.enemies || []).slice(0, 6).map((e) => ({ type: e.type, x: Math.round(e.x), y: Math.round(e.y), h: e.baseH, w: e.baseW }));
  return {
    stage: s?.name,
    room: s?.roomNumber,
    env: s?.environment,
    W: s?.worldWidth,
    H: s?.worldHeight,
    F: s?.floorY,
    px: Math.round(p.x),
    py: Math.round(p.y),
    onGround: p.onGround,
    playerScale: t?.playerScale,
    enemyScale: t?.enemyScale,
    baseW: p.baseW,
    baseH: p.baseH,
    foes,
    foeCount: eng.enemies?.length,
    plats: s?.platforms?.length,
    status: eng.status,
  };
});
await page.screenshot({ path: `/tmp/neo-room-${room}.png` });
console.log(JSON.stringify(state, null, 2));
console.log('---LOGS---');
console.log(logs.filter((l) => /error|neo-tokyo|fail/i.test(l)).slice(0, 30).join('\n') || '(no error logs)');
await browser.close();
