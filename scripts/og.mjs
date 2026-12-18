// Renders share cards (public/og/<lang>/<slug>.png and public/og/<lang>/site.png) with headless Chromium.
// Run after adding a law or changing a title, phrase, verdict or evidence grade: npm run og [-- <slug>]
// Needs `npx playwright install chromium` once. Run `npm run figures` first so the pictures are in.
// Labels come from src/i18n.ts, so the cards always say what the site says.
import { chromium } from 'playwright';
import { readFileSync, readdirSync, mkdirSync, existsSync, writeFileSync, rmSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse } from 'yaml';
import { domainLabel, verdictLabel, evidenceLabel } from '../src/i18n.ts';
import { LITERATA, MINCHO, ttfPath } from './fonts.mjs';
import { cardKey, siteKey } from './card-inputs.mjs';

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
// the same five marks as src/components/VerdictGlyph.astro
const GLYPH = {
  holds: '<circle cx="8" cy="8" r="6.5" fill="currentColor"/>',
  partly: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 0 0 13Z" fill="currentColor"/>',
  overstated: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 8V1.5A6.5 6.5 0 0 1 14.5 8Z" fill="currentColor"/>',
  myth: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  untested: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.2 2"/>',
};
const glyph = (v, size) => `<svg viewBox="0 0 16 16" width="${size}" height="${size}">${GLYPH[v]}</svg>`;
const filled = { strong: 3, moderate: 2, weak: 1, unverified: 0 };
const meter = (level) =>
  `<span class="m ${level === 'unverified' ? 'u' : ''}">${[0, 1, 2].map((i) => `<i class="${i < filled[level] ? 'on' : ''}"></i>`).join('')}</span>`;

const fontUrl = async (f) => pathToFileURL(await ttfPath(f)).href;
const mincho = Object.fromEntries(await Promise.all(MINCHO.map(async (f) => [f.weight, await fontUrl(f)])));
const css = `
@font-face{font-family:N;src:url(${await fontUrl(LITERATA.roman)});font-weight:200 900}
@font-face{font-family:N;font-style:italic;src:url(${await fontUrl(LITERATA.italic)});font-weight:200 900}
@font-face{font-family:M;src:url(${mincho[600]});font-weight:600}
@font-face{font-family:M;src:url(${mincho[800]});font-weight:800}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#f6f5f1;color:#161615;font-family:N,M,serif;padding:40px 64px 0;position:relative;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:flex-end;padding-bottom:10px;border-bottom:4px double #161615}
.mast{font-weight:640;font-size:38px;letter-spacing:-.025em;line-height:1}
.tag{font-size:22px;color:#6b6963;font-style:italic}
.ja .tag{font-style:normal;font-weight:600;font-size:21px}
.main{display:flex;gap:40px;margin-top:34px}
.fig{width:230px;height:230px;flex:none;background:#ecebe5;outline:1px solid #cfcdc5;outline-offset:-1px;overflow:hidden;display:grid;place-items:center}
.fig img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.04)}
.fig.contain{background:#fff}.fig.contain img{object-fit:contain;padding:8%}
.fig .i{font-weight:300;font-size:110px;color:#4a4945}
.r{min-width:0;flex:1}
.d{display:flex;align-items:center;gap:10px;font-size:21px;color:#6b6963}.d i{width:12px;height:12px;display:inline-block}
.ja .d{font-weight:600}
.t{font-weight:560;letter-spacing:-.015em;line-height:1.05;margin-top:8px;text-wrap:balance}
.ja .t{font-weight:800;font-feature-settings:'pkna';line-height:1.28}
.p{font-style:italic;color:#4a4945;line-height:1.22;margin-top:12px;text-wrap:balance}
.ja .p{font-style:normal;font-weight:600;line-height:1.5}
.f{position:absolute;left:64px;right:64px;bottom:38px;display:flex;align-items:flex-end;justify-content:space-between;gap:28px;border-top:2px solid #161615;padding-top:14px}
.k{font-size:19px;color:#6b6963;font-variant-caps:all-small-caps;letter-spacing:.06em;font-weight:520}
.ja .k{font-variant-caps:normal;letter-spacing:.04em;font-weight:600;font-size:18px}
.v{display:flex;align-items:center;gap:16px;font-weight:560;font-size:62px;line-height:1;letter-spacing:-.015em;margin-top:6px}
.ja .v{font-weight:800;font-size:54px;font-feature-settings:'pkna'}
.bad{color:#b02a1c}
.e{display:flex;align-items:center;justify-content:flex-end;gap:12px;font-size:28px;color:#4a4945;margin-top:8px}
.ja .e{font-weight:600;font-size:26px}
.m{display:inline-flex;align-items:flex-end;gap:4px}.m i{width:8px;height:28px;background:#a3a097}.m i.on{background:#161615}.m.u i{background:none;box-shadow:inset 0 0 0 1.5px #6b6963}
.tally{display:flex;gap:44px;margin-top:6px}
.tally div{display:flex;flex-direction:column;gap:6px}
.tally b{font-weight:560;font-size:72px;line-height:1;font-variant-numeric:lining-nums}
.tally span{display:flex;align-items:center;gap:8px;font-size:24px;color:#4a4945}
.ja .tally span{font-weight:600;font-size:22px}
`;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const len = (s) => [...s].length;
const titleSize = (t, lang) => (lang === 'en' ? (len(t) <= 22 ? 70 : len(t) <= 34 ? 58 : 48) : len(t) <= 8 ? 66 : len(t) <= 14 ? 54 : 44);
const phraseSize = (p, lang) => (lang === 'en' ? (len(p) <= 50 ? 34 : len(p) <= 80 ? 29 : 25) : len(p) <= 24 ? 30 : len(p) <= 40 ? 27 : 24);
const figures = JSON.parse(readFileSync(join(root, 'data/figures.json'), 'utf8'));
const head = (lang) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<style>${css}</style><body class="${lang === 'ja' ? 'ja' : ''}">
<div class="top"><span class="mast">Business Laws</span><span class="tag">${lang === 'en' ? 'How true is it?' : 'それ、どこまで本当？'}</span></div>`;

const tmp = mkdtempSync(join(tmpdir(), 'og-'));
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
async function render(html, path) {
  const file = join(tmp, 'card.html');
  writeFileSync(file, html);
  await page.goto(pathToFileURL(file).href, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path });
}

const slugs = readdirSync(join(root, 'content/laws/en')).map((f) => f.replace(/\.md$/, ''));
const all = slugs.map((slug) => ({ slug, en: fm(join(root, 'content/laws/en', `${slug}.md`)), ja: fm(join(root, 'content/laws/ja', `${slug}.md`)) }));
const manifestPath = join(root, 'public/og/manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
let n = 0;
for (const lang of ['en', 'ja']) {
  const out = join(root, 'public/og', lang);
  if (!existsSync(out)) mkdirSync(out, { recursive: true });
  const verdictWord = lang === 'en' ? 'How true?' : 'どこまで本当？';
  const evidenceWord = lang === 'en' ? 'Evidence' : '証拠の強さ';
  for (const { slug, en, ja } of all) {
    if (only && only !== slug) continue;
    const tx = lang === 'en' ? en : ja;
    const fig = figures[slug];
    const img = fig?.file && existsSync(join(root, 'public/figures', `${slug}.webp`)) ? pathToFileURL(join(root, 'public/figures', `${slug}.webp`)).href : null;
    const initial = [...tx.title.replace(/^(the|a)\s+/i, '')][0];
    const figure = img
      ? `<div class="fig ${fig.kind === 'logo' || fig.fit === 'contain' ? 'contain' : ''}"><img src="${img}" style="${fig.focus === 'top' ? 'object-position:50% 18%' : ''}"></div>`
      : `<div class="fig"><span class="i">${esc(initial)}</span></div>`;
    const bad = en.verdict === 'myth' || en.verdict === 'overstated';
    const html = `${head(lang)}
      <div class="main">${figure}
        <div class="r"><div class="d"><i style="background:${colors[en.domain]}"></i>${esc(domainLabel[en.domain][lang])}</div>
        <div class="t" style="font-size:${titleSize(tx.title, lang)}px">${esc(tx.title)}</div>
        ${tx.phrase === tx.title ? '' : `<div class="p" style="font-size:${phraseSize(tx.phrase, lang)}px">${lang === 'en' ? `“${esc(tx.phrase)}”` : `「${esc(tx.phrase)}」`}</div>`}</div>
      </div>
      <div class="f">
        <div><div class="k">${verdictWord}</div><div class="v ${bad ? 'bad' : ''}">${glyph(en.verdict, lang === 'en' ? 44 : 40)}${esc(verdictLabel[en.verdict][lang])}</div></div>
        <div style="text-align:right"><div class="k">${evidenceWord}</div><div class="e">${meter(en.evidence)}${esc(evidenceLabel[en.evidence][lang])}</div></div>
      </div></body></html>`;
    await render(html, join(out, `${slug}.png`));
    manifest[`${lang}/${slug}`] = cardKey(lang, en, tx, fig);
    n++;
  }
  if (!only) {
    const order = ['holds', 'partly', 'overstated', 'myth', 'untested'];
    const counts = order.map((v) => [v, all.filter((l) => l.en.verdict === v).length]).filter(([, c]) => c > 0);
    const html = `${head(lang)}
      <div style="margin-top:46px;font-weight:${lang === 'en' ? 560 : 900};font-size:${lang === 'en' ? 54 : 46}px;line-height:${lang === 'en' ? 1.12 : 1.4};letter-spacing:${lang === 'en' ? '-.015em' : '.02em'};max-width:1040px;text-wrap:balance">${
        lang === 'en'
          ? 'Sell the shovels, cross the chasm, anchor first: how much of each business law the evidence supports.'
          : 'ツルハシを売れ、キャズムを越えろ、先に数字を出せ。<br>ビジネスの法則を、証拠がどこまで支えているか。'
      }</div>
      <div class="f"><div><div class="k">${lang === 'en' ? `${all.length} laws, how true?` : `${all.length} の法則、どこまで本当？`}</div>
        <div class="tally">${counts.map(([v, c]) => `<div><b>${c}</b><span class="${v === 'myth' || v === 'overstated' ? 'bad' : ''}">${glyph(v, 20)}${esc(verdictLabel[v][lang])}</span></div>`).join('')}</div></div>
      </div></body></html>`;
    await render(html, join(out, 'site.png'));
    manifest[`${lang}/site`] = siteKey(lang, all.map((l) => l.en.verdict));
    n++;
  }
}
const sorted = Object.fromEntries(Object.entries(manifest).filter(([k]) => k.endsWith('/site') || slugs.includes(k.split('/')[1])).sort());
writeFileSync(manifestPath, `${JSON.stringify(sorted, null, 2)}\n`);
await browser.close();
rmSync(tmp, { recursive: true, force: true });
console.log(`wrote ${n} share cards`);
