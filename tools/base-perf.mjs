import puppeteer from 'puppeteer-core';
const url = process.argv[2];
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900'],
  defaultViewport: { width: 1400, height: 900 },
});
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__nocturneEngine?.status === 'PLAYING' || window.__nocturneEngine?.status === 'CAMP', { timeout: 20000 });
await new Promise((r) => setTimeout(r, 800));
await page.evaluate(() => {
  window.__frames = [];
  let last = performance.now();
  const loop = (t) => { window.__frames.push(t - last); last = t; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
});
await page.keyboard.down('ArrowRight');
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 4000));
await page.keyboard.up('Space');
await page.keyboard.up('ArrowRight');
const result = await page.evaluate(() => {
  const frames = window.__frames.slice(8);
  frames.sort((a, b) => a - b);
  const sum = frames.reduce((a, b) => a + b, 0);
  const p = (q) => frames[Math.min(frames.length - 1, Math.floor(q * (frames.length - 1)))];
  return { n: frames.length, avg: +(sum / frames.length).toFixed(2), p95: +p(0.95).toFixed(2), worst: +frames.at(-1).toFixed(2), name: window.__nocturneEngine.currentStage?.name };
});
console.log(JSON.stringify(result));
await browser.close();
