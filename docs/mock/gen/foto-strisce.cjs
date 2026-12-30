// Fotografa una pagina dell'anteprima a strisce di N tavole. Uso: node foto3.cjs <pagina> [scala] [N]
const { chromium } = require('playwright');
(async () => {
const [pag, scala = '0.75', n = '4'] = process.argv.slice(2);
const base = require('path').dirname(__dirname);
require('fs').mkdirSync(`${base}/foto`, { recursive: true });
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 5200, height: 960 }, deviceScaleFactor: Number(scala) });
await p.goto(`file://${base}/anteprima/${pag}.html`);
await p.evaluate(() => document.fonts.ready);
await p.waitForTimeout(300);
const r = await p.evaluate(() => [...document.querySelectorAll('.tav')].map(t => { const q = t.getBoundingClientRect(); return { x: q.x, y: q.y, w: q.width, h: q.height }; }));
for (let i = 0, k = 0; i < r.length; i += Number(n), k++) { const s = r.slice(i, i + Number(n));
  await p.screenshot({ path: `${base}/foto/${pag}-s${k}.png`, clip: { x: s[0].x - 8, y: s[0].y - 8, width: s[s.length - 1].x + s[s.length - 1].w - s[0].x + 16, height: Math.max(...s.map(q => q.h)) + 16 } }); }
await b.close();
})();
