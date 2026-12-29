// Fotografa le tavole dell'anteprima locale. Uso: node foto.cjs <pagina> [scala]
const { chromium } = require('playwright');
(async () => {
const [pag, scala = '0.75'] = process.argv.slice(2);
const base = require('path').dirname(__dirname);
require('fs').mkdirSync(`${base}/foto`, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 4400, height: 960 }, deviceScaleFactor: Number(scala) });
await p.goto(`file://${base}/anteprima/${pag}.html`);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
const r = await p.evaluate(() => [...document.querySelectorAll('.tav')].map(t => { const q = t.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; }));
const gruppo = async (nome, da, a) => { const s = r.slice(da, a); if (!s.length) return;
  const x = s[0].x - 10, y = s[0].y - 10, w = s[s.length - 1].x + s[s.length - 1].w - s[0].x + 20, h = Math.max(...s.map(q => q.h)) + 20;
  await p.screenshot({ path: `${base}/foto/${pag}-${nome}.png`, clip: { x, y, width: w, height: h } }); };
if (r.length === 1) await gruppo('tutto', 0, 1);
else { await gruppo('id', 0, 1); await gruppo('a', 1, 5); await gruppo('b', 5, 8); }
const fuori = await p.evaluate(() => [...document.querySelectorAll('.tav')].map(t => {
  const r = t.getBoundingClientRect(); const radice = t.firstElementChild; let peggio = 0, chi = '';
  for (const e of radice.querySelectorAll('*')) { const q = e.getBoundingClientRect(); if (!q.width || !q.height) continue;
    if (e.closest('svg') && e.tagName !== 'svg') continue;
    const d = Math.max(q.right - r.right, q.bottom - r.bottom, r.left - q.left, r.top - q.top);
    if (d > peggio + 0.5) { peggio = d; chi = (e.textContent || e.tagName).trim().slice(0, 40); } }
  // testi tagliati dentro una riga
  const tagli = [...radice.querySelectorAll('span,div')].filter(e => e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflow === 'hidden' && e.children.length === 0).map(e => e.textContent.trim().slice(0, 30));
  return [t.dataset.f, Math.round(peggio), chi, tagli]; }).filter(x => x[1] > 0 || x[3].length));
console.log(pag, 'fuori tavola o tagli:', JSON.stringify(fuori));
await b.close();
})();
