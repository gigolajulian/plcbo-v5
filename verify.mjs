// Real Chromium check of v5 at 1440 and 390 (phone at 4x CPU throttle): fonts, errors, overflow, drag vs click, fps, shots.
// Starts its own server.  node verify.mjs   Shots: D:/PLCBO-shots/v5
import { spawn } from 'node:child_process'; import fs from 'node:fs'; import { pathToFileURL, fileURLToPath } from 'node:url'; import path from 'node:path';
const { chromium } = await import(pathToFileURL('C:/Users/Julian/AppData/Roaming/npm/node_modules/@playwright/cli/node_modules/playwright/index.mjs').href);
const HERE = path.dirname(fileURLToPath(import.meta.url)), OUT = 'D:/PLCBO-shots/v5', URL = 'http://localhost:4177/';
fs.mkdirSync(OUT, { recursive: true });
const srv = spawn(process.execPath, [path.join(HERE, 'serve.mjs')], { env: { ...process.env, PORT: '4177' } });
await new Promise(r => srv.stdout.once('data', r));
const b = await chromium.launch({ args: ['--enable-gpu', '--ignore-gpu-blocklist'] });
let fail = 0; const bad = m => { fail++; console.log('  FAIL', m); };
for (const [n, vp, dpr] of [['desk', { width: 1440, height: 900 }, 1], ['phone', { width: 390, height: 844 }, 3]]) {
  const p = await b.newPage({ viewport: vp, deviceScaleFactor: dpr, hasTouch: n === 'phone' }); const errs = [];
  p.on('console', m => m.type() === 'error' && !/cloudflareinsights|CORS|net::ERR_FAILED/.test(m.text()) && errs.push(m.text())); p.on('pageerror', e => errs.push(e.message)); p.on('requestfailed', r => !r.url().includes('cloudflareinsights') && errs.push('fail ' + r.url()));
  if (n === 'phone') { const c = await p.context().newCDPSession(p); await c.send('Emulation.setCPUThrottlingRate', { rate: 4 }); }
  await p.goto(URL); await p.waitForTimeout(1200); await p.screenshot({ path: `${OUT}/${n}-splash.png` });
  await p.waitForTimeout(6000); await p.screenshot({ path: `${OUT}/${n}-rest.png` });
  const fonts = await p.evaluate(() => ['900 20px eurostile-extended', '500 20px eurostile-extended'].map(f => document.fonts.check(f)));
  if (fonts.includes(false)) bad(`${n} fonts not loaded ${fonts}`);
  const fps = await p.evaluate(() => new Promise(r => { let k = 0; const t = performance.now(); const f = () => { k++; performance.now() - t < 2000 ? requestAnimationFrame(f) : r(k / 2); }; requestAnimationFrame(f); }));
  if (fps < 45) bad(`${n} fps ${fps}`);
  // drag spins and does not open; a plain click on a cover opens its spread
  const ang = () => p.evaluate(() => getComputedStyle(document.querySelector('.rc i')).transform);
  const a0 = await ang();
  if (n === 'desk') { await p.mouse.move(900, 600); await p.mouse.down(); for (let i = 1; i <= 10; i++) await p.mouse.move(900 - i * 30, 600); await p.mouse.up(); }
  else { const c = await p.context().newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 300, y: 600 }] });
    for (let i = 1; i <= 10; i++) await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 300 - i * 20, y: 600 }] });
    await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
  await p.waitForTimeout(100);
  if (a0 === await ang()) bad(`${n} drag did not turn the ring`);
  if (await p.evaluate(() => scrollY) !== 0) bad(`${n} drag opened an issue`);
  if (n === 'desk') {
    await p.waitForTimeout(1200); await p.mouse.move(720, 640); await p.waitForTimeout(1300);
    await p.screenshot({ path: `${OUT}/desk-hover.png` });
    if (!await p.evaluate(() => document.getElementById('stage').classList.contains('deep'))) console.log('  note: pointer at 720,640 not over a cover, no hover shot');
  }
  for (const f of [.3, .7]) { await p.evaluate(f => scrollTo(0, (document.getElementById('ring').offsetHeight - innerHeight) * f), f); await p.waitForTimeout(700); await p.screenshot({ path: `${OUT}/${n}-scroll${f}.png` }); }
  await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(800);
  const pt = await p.evaluate(() => { for (const i of document.querySelectorAll('.rc i')) { const r = i.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2; if (y > 80 && y < innerHeight - 160 && document.elementFromPoint(x, y) === i) return [x, y]; } });
  if (!pt) bad(`${n} no clickable cover found`); else { await p.mouse.click(...pt); await p.waitForTimeout(1600); if (await p.evaluate(() => scrollY) < 500) bad(`${n} click did not open an issue`); await p.screenshot({ path: `${OUT}/${n}-opened.png` }); }
  await p.evaluate(() => document.getElementById('commission').scrollIntoView()); await p.waitForTimeout(900); await p.screenshot({ path: `${OUT}/${n}-back.png` });
  const ov = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (ov > 0) bad(`${n} overflow ${ov}px`);
  if (errs.length) bad(`${n} errors ${errs.slice(0, 5).join(' | ')}`);
  console.log(n, { fonts, fps, overflow: ov, errors: errs.length });
  await p.close();
}
// reduced motion: no splash, everything visible
const r = await b.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }); await r.goto(URL); await r.waitForTimeout(1500);
if (await r.evaluate(() => !!document.getElementById('splash') || document.querySelectorAll('.spread.shut').length)) bad('reduced motion left a splash or a shut spread');
await r.screenshot({ path: `${OUT}/reduced.png` }); await r.close();
await b.close(); srv.kill();
console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
