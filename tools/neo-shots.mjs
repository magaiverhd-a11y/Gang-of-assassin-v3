import puppeteer from 'puppeteer-core';

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900'],
  defaultViewport: { width: 1400, height: 900 },
});
const page = await browser.newPage();
page.on('pageerror', (err) => console.log('PAGEERROR', err.message));

async function shot(room, x, y, name) {
  const url = `http://127.0.0.1:5173/?raid=cyberpunk_city&room=${room}&debug&mobile=0`;
  await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await page.waitForFunction(() => window.__nocturneEngine?.status === 'PLAYING', { timeout: 20000 });
  await new Promise((r) => setTimeout(r, 800));
  await page.evaluate(({ x, y }) => {
    const eng = window.__nocturneEngine;
    eng.player.x = x;
    eng.player.y = y;
    eng.player.vx = 0;
    eng.player.vy = 0;
    eng.player.onGround = true;
    eng.camera.x = x;
    eng.camera.y = y;
    eng.camera.targetX = x;
    eng.camera.targetY = y;
    eng.camera.anchorY = y;
  }, { x, y });
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: `/tmp/${name}.png` });
  console.log('shot', name);
}

await shot(1, 150, 1500, 'neo-r1-start');
await shot(1, 2000, 700, 'neo-r1-high');
await shot(2, 400, 1000, 'neo-r2-start');
await shot(3, 200, 3220, 'neo-r3-start');
await shot(3, 1500, 900, 'neo-r3-high');
await shot(5, 400, 4000, 'neo-r5-start');
await shot(5, 1400, 700, 'neo-r5-crown');
await browser.close();
