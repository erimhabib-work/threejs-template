// npm run check -- [--dist] [--stage <name>] [--view <name>] [--strip <beat>] [--size 960x540]
//
// Captures named moments of the piece through its deep links, builds a contact sheet, and reports PASS/FAIL lines.
//   default   every beat at rest, or the views in checks/views.json ([{ "name", "beat", "t" }], beat is 1-based)
//   --dist    test the built dist/index.html from file:// (run `npm run build` first) and fail on any network request
//   --stage   folder under checks/ for the output (default: work)
//   --view    capture only the view with this name
//   --strip   capture ten frames of the move into beat <n> (t = 0..1) as one strip
// Exit code 1 when anything fails. Read the contact sheet afterwards: numbers do not catch bad composition.
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { findChrome, CHROME_ARGS } from './chrome-path.mjs';

const args = process.argv.slice(2);
const opt = (name, def) => { const i = args.indexOf(`--${name}`); return i < 0 ? def : args[i + 1]; };
const flag = (name) => args.includes(`--${name}`);
const [W, H] = opt('size', '960x540').split('x').map(Number);
const stage = opt('stage', 'work');
const outDir = resolve('checks', stage);
mkdirSync(outDir, { recursive: true });

const results = [];
const pass = (name, ok, detail = '') => results.push(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  ${detail}` : ''}`);

// ---- where to load the piece from ----
let base, server;
if (flag('dist')) {
  const file = resolve('dist/index.html');
  if (!existsSync(file)) { console.error('No dist/index.html: run `npm run build` first.'); process.exit(1); }
  base = pathToFileURL(file).href;
} else {
  const up = await fetch('http://localhost:5173/').then((r) => r.ok).catch(() => false);
  if (up) base = 'http://localhost:5173/';
  else {
    const { createServer } = await import('vite');
    server = await createServer({ server: { port: 5199, strictPort: false }, logLevel: 'error' });
    await server.listen();
    base = server.resolvedUrls.local[0];
  }
}

const executablePath = findChrome();
if (!executablePath) { console.error('Chrome not found. Set CHROME_PATH.'); process.exit(1); }
const browser = await chromium.launch({ executablePath, args: CHROME_ARGS, headless: true });
const page = await browser.newPage({ viewport: { width: W, height: H } });
const errors = [], requests = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(`uncaught: ${e.message}`));
page.on('request', (r) => { const u = r.url(); if (!u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith('blob:')) requests.push(u); });

async function shoot(beat, t) {
  const url = `${base}${base.includes('?') ? '&' : '?'}beat=${beat}&t=${t}&capture=1`;
  await page.goto(url, { waitUntil: 'load' });
  await page.waitForFunction(() => window.__ready === true, null, { timeout: 60_000 });
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
  return page.screenshot({ type: 'png' });
}

// ---- which moments ----
await page.goto(`${base}${base.includes('?') ? '&' : '?'}capture=1`, { waitUntil: 'load' });
await page.waitForFunction(() => window.__ready === true, null, { timeout: 60_000 });
const beatCount = await page.evaluate(() => window.__piece?.beats ?? 1);
let views = existsSync('checks/views.json')
  ? JSON.parse(readFileSync('checks/views.json', 'utf8'))
  : Array.from({ length: beatCount }, (_, i) => ({ name: `beat-${String(i + 1).padStart(2, '0')}`, beat: i + 1, t: 1 }));
if (opt('view')) views = views.filter((v) => v.name === opt('view'));
const strip = opt('strip');
if (strip) views = Array.from({ length: 10 }, (_, i) => ({ name: `strip-${strip}-${i}`, beat: Number(strip), t: +(i / 9).toFixed(3) }));

// ---- capture ----
const shots = [];
for (const v of views) {
  const png = await shoot(v.beat, v.t);
  writeFileSync(resolve(outDir, `${v.name}.png`), png);
  shots.push({ name: v.name, label: `${v.name} · beat ${v.beat} t=${v.t}`, data: png.toString('base64') });
}

// ---- contact sheet and blank-frame test, drawn in the browser so no image library is needed ----
const cols = strip ? 5 : Math.min(4, shots.length);
const sheet = await page.evaluate(async ({ shots, cols, W, H }) => {
  const tw = Math.round(W / 2), th = Math.round(H / 2), pad = 22;
  const rows = Math.ceil(shots.length / cols);
  const c = document.createElement('canvas');
  c.width = cols * tw; c.height = rows * (th + pad);
  const g = c.getContext('2d');
  g.fillStyle = '#222'; g.fillRect(0, 0, c.width, c.height);
  const blank = [];
  for (const [i, s] of shots.entries()) {
    const img = new Image();
    img.src = `data:image/png;base64,${s.data}`;
    await img.decode();
    const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + pad);
    g.drawImage(img, x, y + pad, tw, th);
    g.fillStyle = '#ddd'; g.font = '12px sans-serif'; g.fillText(s.label, x + 6, y + 15);
    const probe = document.createElement('canvas'); probe.width = 64; probe.height = 36;
    const pg = probe.getContext('2d'); pg.drawImage(img, 0, 0, 64, 36);
    const d = pg.getImageData(0, 0, 64, 36).data;
    let min = 255, max = 0;
    for (let k = 0; k < d.length; k += 4) { const l = d[k] + d[k + 1] + d[k + 2]; min = Math.min(min, l); max = Math.max(max, l); }
    if (max - min < 12) blank.push(s.name);
  }
  return { png: c.toDataURL('image/png').split(',')[1], blank };
}, { shots, cols, W, H });
const sheetName = strip ? `strip-${strip}.png` : opt('view') ? `${opt('view')}-sheet.png` : 'contact.png';
writeFileSync(resolve(outDir, sheetName), Buffer.from(sheet.png, 'base64'));

pass('Frames captured', shots.length > 0, `${shots.length}`);
pass('No blank frames', sheet.blank.length === 0, sheet.blank.join(', '));
pass('No console errors', errors.length === 0, errors.slice(0, 3).join(' | '));
if (flag('dist')) pass('No network requests', requests.length === 0, requests.slice(0, 3).join(' | '));

await browser.close();
if (server) await server.close();
console.log(results.join('\n'));
console.log(`Contact sheet: checks/${stage}/${sheetName}. Open it and look before you commit.`);
process.exit(results.some((r) => r.startsWith('FAIL')) ? 1 : 0);
