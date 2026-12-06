import puppeteer from 'puppeteer-core';
const url = 'http://127.0.0.1:5173/?raid=cyberpunk_city&room=4&debug&mobile=0';
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-gpu', '--window-size=1400,900'],
  defaultViewport: { width: 1400, height: 900 },
});
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
await page.waitForFunction(() => window.__nocturneEngine?.status === 'PLAYING', { timeout: 20000 });
await new Promise((r) => setTimeout(r, 1500));
const client = await page.createCDPSession();
await client.send('Profiler.enable');
await client.send('Profiler.start');
await page.keyboard.down('ArrowRight');
await page.keyboard.down('Space');
await new Promise((r) => setTimeout(r, 2500));
await page.keyboard.up('Space');
await page.keyboard.up('ArrowRight');
const { profile } = await client.send('Profiler.stop');
const nodes = profile.nodes;
const byId = new Map(nodes.map((n) => [n.id, n]));
const self = new Map();
function nameOf(n) {
  const c = n.callFrame;
  const fn = c.functionName || '(anon)';
  const url = (c.url || '').split('/').slice(-2).join('/');
  return `${fn} ${url}:${c.lineNumber}`;
}
for (const n of nodes) {
  const hits = n.hitCount || 0;
  if (!hits) continue;
  const key = nameOf(n);
  self.set(key, (self.get(key) || 0) + hits);
}
const top = [...self.entries()].sort((a, b) => b[1] - a[1]).slice(0, 25);
console.log(top.map(([k, v]) => `${v}\t${k}`).join('\n'));
await browser.close();
