import puppeteer from 'puppeteer-core';

const EXPECT = {
  1: { doorY: 720, bossY: 720 },
  2: { doorY: 820, bossY: 820 },
  3: { doorY: 580, bossY: 580 },
  4: { doorY: 460, bossY: 460 },
  5: { doorY: 600, bossY: 600 },
};

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900'],
  defaultViewport: { width: 1400, height: 900 },
});
const page = await browser.newPage();
page.on('pageerror', (err) => console.log('PAGEERROR', err.message));

async function load(room) {
  await page.goto(`http://127.0.0.1:5173/?raid=cyberpunk_city&room=${room}&debug&mobile=0`, {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });
  await page.waitForFunction(() => window.__nocturneEngine?.status === 'PLAYING', { timeout: 20000 });
  await new Promise((r) => setTimeout(r, 700));
}

for (const room of [1, 2, 3, 4, 5]) {
  await load(room);
  const report = await page.evaluate((expect) => {
    const eng = window.__nocturneEngine;
    const s = eng.currentStage;
    const t = eng.effectiveTuning || eng.tuning;
    const under = (x, y) => s.platforms.some((p) => x >= p.x - 8 && x <= p.x + p.w + 8 && Math.abs(p.y - y) <= 8);
    const floatingFoes = eng.enemies.filter((e) => !under(e.x, e.y)).map((e) => `${e.type}@${Math.round(e.x)},${Math.round(e.y)}`);
    const door = eng.interactables.find((it) => it.kind === 'exit_door');
    const boss = eng.enemies.find((e) => e.isBoss);
    const badPlats = s.platforms.filter((p) => p.x < -1 || p.y < -1 || p.w <= 0 || p.h <= 0 || !p.neoKind || p.x + p.w > s.worldWidth + 2);
    return {
      name: s.name,
      scale: t.playerScale,
      enemyScale: t.enemyScale,
      spawnOn: under(eng.player.x, eng.player.y) && eng.player.onGround,
      door: door && { x: Math.round(door.x), y: Math.round(door.y), on: under(door.x, door.y) },
      doorOk: door && Math.abs(door.y - expect.doorY) <= 8,
      boss: boss && { type: boss.type, x: Math.round(boss.x), y: Math.round(boss.y), on: under(boss.x, boss.y) },
      bossOk: boss && Math.abs(boss.y - expect.bossY) <= 8,
      floatingFoes,
      badPlats: badPlats.map((p) => p.id),
      foeN: eng.enemies.length,
    };
  }, EXPECT[room]);
  console.log('ROOM', room, JSON.stringify(report));
  await page.screenshot({ path: `/tmp/neo-check-r${room}.png` });
}

// Jump from the map 1 fire escape: should rise and land back on a floor, not fall through the world.
await load(1);
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 180));
await page.keyboard.up('Space');
await new Promise((r) => setTimeout(r, 900));
const jump = await page.evaluate(() => {
  const p = window.__nocturneEngine.player;
  return { x: Math.round(p.x), y: Math.round(p.y), on: p.onGround, status: window.__nocturneEngine.status };
});
console.log('JUMP', JSON.stringify(jump));

// Elevator must carry the player upward.
await load(3);
const elev = await page.evaluate(async () => {
  const eng = window.__nocturneEngine;
  const car = eng.platforms.find((p) => p.neoKind === 'elevator');
  eng.player.x = car.x + car.w / 2;
  eng.player.y = car.y;
  eng.player.vx = 0;
  eng.player.vy = 0;
  eng.player.onGround = true;
  const y0 = car.y;
  await new Promise((r) => setTimeout(r, 2200));
  return { y0, y1: Math.round(eng.player.y), carY: Math.round(car.y), on: eng.player.onGround };
});
console.log('ELEV', JSON.stringify(elev));
await browser.close();
