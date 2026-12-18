// Renders share cards (public/og/<lang>/<slug>.png and public/og/<lang>/site.png) with headless Chromium.
// Run after adding a law or changing a title, phrase or verdict: npm run og
// Needs `npx playwright install chromium` once. Run `npm run figures` first so the pictures are in.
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
  market: '#b8452c',
  innovation: '#a07408',
  organization: '#3d7043',
  decision: '#4b4a9e',
  marketing: '#9e3768',
  risk: '#1f6b70',
};
const domain = {
  market: ['Markets & competition', '市場・競争'],
  innovation: ['Innovation', 'イノベーション'],
  organization: ['Organizations & people', '組織・人事'],
  decision: ['Decisions & bias', '意思決定・認知バイアス'],
  marketing: ['Marketing & consumers', 'マーケティング・消費者行動'],
  risk: ['Risk & uncertainty', 'リスク・不確実性'],
};
const verdict = {
  holds: ['● Holds up', '● おおむね本当'],
  partly: ['◐ Partly true', '◐ 条件付きで本当'],
  overstated: ['◔ Overstated', '◔ 言い過ぎ'],
  myth: ['○ Mostly myth', '○ ほぼ俗説'],
  untested: ['◌ Untested', '◌ 検証されていない'],
};
const evidence = {
  strong: ['Strong evidence', '証拠: 強い'],
  moderate: ['Moderate evidence', '証拠: 中程度'],
  weak: ['Weak evidence', '証拠: 弱い'],
  unverified: ['Untested', '証拠: 未検証'],
};
const filled = { strong: 3, moderate: 2, weak: 1, unverified: 0 };
const font = (p) => pathToFileURL(join(root, 'node_modules', p)).href;
const css = `
@font-face{font-family:N;src:url(${font('@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2')}) format('woff2');font-weight:200 800}
@font-face{font-family:N;font-style:italic;src:url(${font('@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2')}) format('woff2');font-weight:200 800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f6f5f1;color:#161615;font-family:N,'Zen Old Mincho',serif;padding:44px 64px 0;position:relative}
.top{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:10px;border-bottom:4px double #161615}
.mast{font-weight:640;font-size:40px;letter-spacing:-.025em;line-height:1}
.tag{font-size:22px;color:#7c7a74;font-style:italic}
.ja .tag{font-family:'Zen Kaku Gothic New',sans-serif;font-style:normal;font-size:20px}
.main{display:flex;gap:44px;margin-top:44px}
.fig{width:220px;height:220px;flex:none;background:#ecebe5;outline:1px solid #d5d3cc;outline-offset:-1px;overflow:hidden;display:grid;place-items:center}
.fig img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.04)}
.fig.logo{background:#fff}.fig.logo img{object-fit:contain;padding:14%;filter:none}
.fig .i{font-style:italic;font-size:110px;color:#7c7a74}
.r{min-width:0;flex:1}
.d{display:flex;align-items:center;gap:10px;font-size:22px;color:#7c7a74}.d i{width:12px;height:12px;display:inline-block}
.ja .d{font-family:'Zen Kaku Gothic New',sans-serif;font-size:20px}
.t{font-weight:560;letter-spacing:-.015em;line-height:1.06;margin-top:10px;text-wrap:balance}
.ja .t{font-family:'Zen Old Mincho',serif;font-weight:900;letter-spacing:.02em;line-height:1.3}
.p{font-style:italic;color:#4a4945;line-height:1.25;margin-top:16px;text-wrap:balance}
.ja .p{font-family:'Zen Old Mincho',serif;font-style:normal;font-weight:600;line-height:1.5}
.f{position:absolute;left:64px;right:64px;bottom:44px;display:flex;align-items:center;gap:28px;border-top:2px solid #161615;padding-top:16px;font-size:26px}
.ja .f{font-family:'Zen Kaku Gothic New',sans-serif;font-size:24px}
.v.bad{color:#b02a1c}
.m{display:inline-flex;align-items:flex-end;gap:3px;margin-right:10px}.m i{width:6px;height:22px;background:#d3d1c9}.m i.on{background:#161615}.m.u i{background:none;box-shadow:inset 0 0 0 1.5px #7c7a74}
.e{display:flex;align-items:center;color:#4a4945}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const titleSize = (t, lang) => (lang === 'en' ? (t.length <= 22 ? 72 : t.length <= 34 ? 60 : 50) : t.length <= 8 ? 72 : t.length <= 14 ? 58 : 48);
const phraseSize = (p, lang) => (lang === 'en' ? (p.length <= 50 ? 38 : p.length <= 80 ? 32 : 28) : p.length <= 24 ? 34 : p.length <= 40 ? 30 : 26);
const figures = JSON.parse(readFileSync(join(root, 'data/figures.json'), 'utf8'));
const head = (lang) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<link rel="stylesheet" href="${font('@fontsource/zen-kaku-gothic-new/400.css')}">
<link rel="stylesheet" href="${font('@fontsource/zen-old-mincho/600.css')}">
<link rel="stylesheet" href="${font('@fontsource/zen-old-mincho/900.css')}">
<style>${css}</style><body class="${lang === 'ja' ? 'ja' : ''}">
<div class="top"><span class="mast">Business Laws</span><span class="tag">${lang === 'en' ? 'How true is it?' : 'それ、どこまで本当？'}</span></div>`;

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
    const L = lang === 'en' ? 0 : 1;
    const k = filled[en.evidence];
    const meter = `<span class="m ${en.evidence === 'unverified' ? 'u' : ''}">${[0, 1, 2].map((i) => `<i class="${i < k ? 'on' : ''}"></i>`).join('')}</span>`;
    const fig = figures[slug];
    const img = fig?.file && existsSync(join(root, 'public/figures', `${slug}.webp`)) ? pathToFileURL(join(root, 'public/figures', `${slug}.webp`)).href : null;
    const initial = [...tx.title.replace(/^(the|a)\s+/i, '')][0];
    const figure = img
      ? `<div class="fig ${fig.kind === 'logo' ? 'logo' : ''}"><img src="${img}" style="${fig.focus === 'top' ? 'object-position:50% 18%' : ''}"></div>`
      : `<div class="fig"><span class="i">${esc(initial)}</span></div>`;
    const bad = en.verdict === 'myth' || en.verdict === 'overstated';
    const html = `${head(lang)}
      <div class="main">${figure}
        <div class="r"><div class="d"><i style="background:${colors[en.domain]}"></i>${domain[en.domain][L]}</div>
        <div class="t" style="font-size:${titleSize(tx.title, lang)}px">${esc(tx.title)}</div>
        ${tx.phrase === tx.title ? '' : `<div class="p" style="font-size:${phraseSize(tx.phrase, lang)}px">${lang === 'en' ? `“${esc(tx.phrase)}”` : `「${esc(tx.phrase)}」`}</div>`}</div>
      </div>
      <div class="f"><span class="v ${bad ? 'bad' : ''}">${verdict[en.verdict][L]}</span><span class="e">${meter}${evidence[en.evidence][L]}</span></div></body></html>`;
    await render(html, join(out, `${slug}.png`));
    n++;
  }
  if (!only) {
    const html = `${head(lang)}
      <div style="margin-top:70px;font-weight:560;font-size:${lang === 'en' ? 64 : 56}px;line-height:1.12;letter-spacing:-.015em;max-width:1000px;text-wrap:balance" class="${lang === 'ja' ? 'tj' : ''}">${lang === 'en' ? 'Gold-rush shovels, the 2&#8209;6&#8209;2 rule, the chasm: what each business law actually rests on.' : 'ツルハシ、2&#8209;6&#8209;2、キャズム。<br>ビジネスの法則が、実際には何に支えられているか。'}</div>
      <style>.tj{font-family:'Zen Old Mincho',serif;font-weight:900!important;letter-spacing:.02em!important;line-height:1.45!important}</style>
      <div class="f"><span>${lang === 'en' ? 'Origin · mechanism · where it breaks · evidence' : '由来・仕組み・限界・証拠の強さ'}</span></div></body></html>`;
    await render(html, join(out, 'site.png'));
    n++;
  }
}
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${n} share cards`);
