// Renders share cards (public/og/<lang>/<slug>.png and public/og/<lang>/site.png) with headless Chromium.
// Run after adding a law or changing a title, phrase or verdict: npm run og
// Needs `npx playwright install chromium` once.
import { chromium } from 'playwright';
import { readFileSync, readdirSync, mkdirSync, existsSync, writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const only = process.argv[2];
const fm = (p) => parse(readFileSync(p, 'utf8').split('\n---\n')[0].replace(/^---\n/, ''));
const colors = {
  market: ['#c43d24', '#f8dcd3'],
  innovation: ['#a87300', '#f8ebc6'],
  organization: ['#3a7535', '#dcebd5'],
  decision: ['#5539ad', '#e3ddf5'],
  marketing: ['#ad2d72', '#f5dae7'],
  risk: ['#0d6f75', '#d0eaeb'],
};
const verdict = {
  holds: ['Holds up', 'おおむね本当'],
  partly: ['Partly true', '条件付きで本当'],
  overstated: ['Overstated', '言い過ぎ'],
  myth: ['Mostly myth', 'ほぼ俗説'],
  untested: ['Untested', '検証されていない'],
};
const filled = { strong: 3, moderate: 2, weak: 1, unverified: 0 };
const font = (p) => pathToFileURL(join(root, 'node_modules', p)).href;
const css = `
@font-face{font-family:B;src:url(${font('@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-opsz-normal.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:M;src:url(${font('@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2')}) format('woff2');font-weight:100 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f3efe6;color:#1a1714;font-family:B,'Zen Kaku Gothic New',sans-serif;display:flex;padding:56px;gap:52px;align-items:center}
.ja{font-family:'Zen Kaku Gothic New',B,sans-serif}
.tile{width:360px;height:360px;border-radius:28px;display:grid;place-items:center;flex:none}
.tile svg{width:74%;height:74%}.tile .hi{fill:#fbf9f4}
.r{display:flex;flex-direction:column;gap:22px;min-width:0;flex:1;padding-bottom:40px}
.k{font:600 20px M,monospace;letter-spacing:.12em;text-transform:uppercase;color:#7a7265}
.p{font-weight:720;font-size:58px;line-height:1.06;letter-spacing:-.02em;text-wrap:balance}
.ja .p{font-weight:700;letter-spacing:0;font-size:52px;line-height:1.25}
.f{display:flex;align-items:center;gap:22px;margin-top:8px}
.v{background:#1a1714;color:#f3efe6;border-radius:999px;padding:10px 22px;font-weight:700;font-size:26px}
.m{display:flex;gap:5px}.m i{width:34px;height:14px;border-radius:3px;background:#d6cebd}.m i.on{background:#1a1714}.m.u i{background:none;border:2px dashed #7a7265}
.brand{position:absolute;right:56px;bottom:40px;display:flex;align-items:center;gap:12px;font-weight:760;font-size:24px}
.brand small{font:500 15px M,monospace;color:#7a7265;letter-spacing:.1em}
`;
const logo = `<svg width="34" height="34" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1a1714"/><path d="M5.2 13.4a4.6 4.6 0 1 1 8.6 2.3L10.2 24H6.6l2.9-6.1a4.6 4.6 0 0 1-4.3-4.5Z" fill="#f3efe6"/><rect x="16.5" y="18" width="3" height="6" rx=".6" fill="#f3efe6"/><rect x="21" y="14" width="3" height="10" rx=".6" fill="#f3efe6"/><rect x="26" y="9.8" width="2.6" height="13.7" rx=".6" fill="none" stroke="#f3efe6" stroke-width="1.1" stroke-dasharray="2 1.4"/></svg>`;
const size = (p, lang) => (lang === 'en' ? (p.length <= 40 ? 64 : p.length <= 70 ? 52 : 44) : p.length <= 22 ? 58 : p.length <= 36 ? 48 : 42);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const browser = await chromium.launch();
async function render(html, path) {
  const file = join(tmp, 'card.html');
  writeFileSync(file, html);
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path });
}
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
let n = 0;
for (const lang of ['en', 'ja']) {
  const out = join(root, 'public/og', lang);
  if (!existsSync(out)) mkdirSync(out, { recursive: true });
  for (const f of readdirSync(join(root, 'content/laws/en'))) {
    const slug = f.replace(/\.md$/, '');
    if (only && only !== slug) continue;
    const en = fm(join(root, 'content/laws/en', f));
    const tx = lang === 'en' ? en : fm(join(root, 'content/laws/ja', f));
    const [ink, tint] = colors[en.domain];
    const svg = readFileSync(join(root, 'src/emblems', `${slug}.svg`), 'utf8').replace(/var\(--card\)/g, '#fbf9f4');
    const k = filled[en.evidence];
    const meter = `<span class="m ${en.evidence === 'unverified' ? 'u' : ''}">${[0, 1, 2].map((i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</span>`;
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><link rel="stylesheet" href="${font('@fontsource/zen-kaku-gothic-new/700.css')}"><style>${css}</style><body class="${lang === 'ja' ? 'ja' : ''}">
      <div class="tile" style="background:${tint};color:${ink}">${svg}</div>
      <div class="r"><div class="k">${esc(tx.title)}</div><div class="p" style="font-size:${size(tx.phrase, lang)}px"><span style="color:${ink}">“</span>${esc(tx.phrase)}<span style="color:${ink}">”</span></div>
      <div class="f"><span class="v">${verdict[en.verdict][lang === 'en' ? 0 : 1]}</span>${meter}</div></div>
      <div class="brand">${logo}<span>Business Laws</span><small>${lang === 'en' ? 'HOW TRUE IS IT?' : 'それ、どこまで本当？'}</small></div></body></html>`;
    await render(html, join(out, `${slug}.png`));
    n++;
  }
  if (!only) {
    const html = `<!doctype html><html lang="${lang}"><meta charset="utf-8"><link rel="stylesheet" href="${font('@fontsource/zen-kaku-gothic-new/700.css')}"><style>${css}
      body{flex-direction:column;align-items:flex-start;justify-content:center;gap:26px}
      .h{font-weight:780;font-size:96px;line-height:.98;letter-spacing:-.03em}.ja .h{font-weight:700;font-size:84px;line-height:1.15;letter-spacing:0}.h span{color:#7a7265}
      .s{font-size:28px;color:#4a443c;max-width:900px;line-height:1.4}</style><body class="${lang === 'ja' ? 'ja' : ''}">
      <div class="k">${lang === 'en' ? 'Business Laws · How true is it?' : 'Business Laws · それ、どこまで本当？'}</div>
      <div class="h">${lang === 'en' ? 'Business laws,<br><span>checked.</span>' : 'ビジネスの法則、<br><span>どこまで本当か。</span>'}</div>
      <div class="s">${lang === 'en' ? 'Where each one came from, why it would happen, where it breaks, and how good the evidence is.' : '由来・仕組み・限界・証拠の強さを、法則ごとに並べて置く。'}</div>
      <div class="brand">${logo}</div></body></html>`;
    await render(html, join(out, 'site.png'));
    n++;
  }
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${n} share cards`);
