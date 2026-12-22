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
import { PUBLIC_SANS, UD_GOTHIC, ttfPath } from './fonts.mjs';
import { cardKey, siteKey } from './card-inputs.mjs';

const root = new URL('..', import.meta.url).pathname;
const only = process.argv[2];
const fm = (p) => parse(readFileSync(p, 'utf8').split('\n---\n')[0].replace(/^---\n/, ''));
// the same pale verdict colours as src/styles/global.css
const VB = { holds: '#d7efd3', partly: '#fff0bf', overstated: '#fddcc0', myth: '#f7cfcf', untested: '#eceef1' };
const tag = (v, lang, cls = '') => `<span class="vt ${cls}" style="background:${VB[v]}">${esc(verdictLabel[v][lang])}</span>`;

const fontUrl = async (f) => pathToFileURL(await ttfPath(f)).href;
const css = `
@font-face{font-family:S;src:url(${await fontUrl(PUBLIC_SANS)});font-weight:100 900}
@font-face{font-family:G;src:url(${await fontUrl(UD_GOTHIC[400])});font-weight:400}
@font-face{font-family:G;src:url(${await fontUrl(UD_GOTHIC[700])});font-weight:700}
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;background:#fff;color:#16181d;font-family:S,G,sans-serif;padding:0 64px;position:relative;overflow:hidden}
.ja{font-family:G,S,sans-serif}
.top{display:flex;justify-content:space-between;align-items:center;height:92px;border-bottom:1px solid #d6d9df}
.mast{display:flex;align-items:center;gap:14px;font-weight:700;font-size:32px;letter-spacing:-.01em}
.tag{font-size:22px;color:#636a76}
.main{display:flex;gap:44px;margin-top:44px}
.fig{width:236px;height:236px;flex:none;background:#f3f4f6;border-radius:8px;overflow:hidden;display:grid;place-items:center}
.fig img{width:100%;height:100%;object-fit:cover}
.fig.contain{background:#fff;box-shadow:inset 0 0 0 1px #d6d9df}.fig.contain img{object-fit:contain;padding:8%}
.fig .i{font-weight:700;font-size:110px;color:#636a76}
.r{min-width:0;flex:1}
.d{font-size:22px;color:#636a76}
.t{font-weight:700;letter-spacing:-.015em;line-height:1.1;margin-top:8px;text-wrap:balance}
.ja .t{letter-spacing:0;line-height:1.3}
.p{color:#444a55;line-height:1.3;margin-top:14px;text-wrap:balance}
.ja .p{line-height:1.5}
.f{position:absolute;left:64px;right:64px;bottom:44px;display:flex;align-items:center;gap:20px;font-size:28px;color:#444a55}
.vt{display:inline-block;color:#16181d;font-weight:700;border-radius:6px;padding:6px 16px;font-size:40px;line-height:1.2}
.f b{color:#16181d;font-weight:700}
.counts{position:absolute;left:64px;right:64px;bottom:44px;display:flex;flex-wrap:wrap;gap:14px 18px}
.counts .vt{font-size:32px;padding:8px 16px}
.counts .n{font-weight:400;margin-left:10px}
`;
const logo = pathToFileURL(join(root, 'public/logo.svg')).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const len = (s) => [...s].length;
const titleSize = (t, lang) => (lang === 'en' ? (len(t) <= 22 ? 64 : len(t) <= 34 ? 54 : 46) : len(t) <= 8 ? 60 : len(t) <= 14 ? 50 : 42);
const phraseSize = (p, lang) => (lang === 'en' ? (len(p) <= 50 ? 32 : len(p) <= 80 ? 28 : 24) : len(p) <= 24 ? 29 : len(p) <= 40 ? 26 : 23);
const figures = JSON.parse(readFileSync(join(root, 'data/figures.json'), 'utf8'));
const head = (lang) => `<!doctype html><html lang="${lang}"><meta charset="utf-8">
<style>${css}</style><body class="${lang === 'ja' ? 'ja' : ''}">
<div class="top"><span class="mast"><img src="${logo}" width="60" height="60">Business Laws</span><span class="tag">${lang === 'en' ? 'Business laws and the evidence behind them' : 'ビジネスの法則と、その証拠'}</span></div>`;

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
  const evidenceWord = lang === 'en' ? 'Evidence:' : '証拠の強さ：';
  for (const { slug, en, ja } of all) {
    if (only && only !== slug) continue;
    const tx = lang === 'en' ? en : ja;
    const fig = figures[slug];
    const img = fig?.file && existsSync(join(root, 'public/figures', `${slug}.webp`)) ? pathToFileURL(join(root, 'public/figures', `${slug}.webp`)).href : null;
    const initial = [...tx.title.replace(/^(the|a)\s+/i, '')][0];
    const figure = img
      ? `<div class="fig ${fig.kind === 'logo' || fig.fit === 'contain' ? 'contain' : ''}"><img src="${img}" style="${fig.focus === 'top' ? 'object-position:50% 18%' : ''}"></div>`
      : `<div class="fig"><span class="i">${esc(initial)}</span></div>`;
    const html = `${head(lang)}
      <div class="main">${figure}
        <div class="r"><div class="d">${esc(domainLabel[en.domain][lang])}</div>
        <div class="t" style="font-size:${titleSize(tx.title, lang)}px">${esc(tx.title)}</div>
        ${tx.phrase === tx.title ? '' : `<div class="p" style="font-size:${phraseSize(tx.phrase, lang)}px">${lang === 'en' ? `“${esc(tx.phrase)}”` : `「${esc(tx.phrase)}」`}</div>`}</div>
      </div>
      <div class="f">${tag(en.verdict, lang)}<span>${evidenceWord} <b>${esc(evidenceLabel[en.evidence][lang])}</b></span></div></body></html>`;
    await render(html, join(out, `${slug}.png`));
    manifest[`${lang}/${slug}`] = cardKey(lang, en, tx, fig);
    n++;
  }
  if (!only) {
    const order = ['holds', 'partly', 'overstated', 'myth', 'untested'];
    const counts = order.map((v) => [v, all.filter((l) => l.en.verdict === v).length]).filter(([, c]) => c > 0);
    const html = `${head(lang)}
      <div style="margin-top:64px;font-weight:700;font-size:${lang === 'en' ? 46 : 38}px;line-height:${lang === 'en' ? 1.15 : 1.4};letter-spacing:${lang === 'en' ? '-.015em' : '0'};max-width:780px;text-wrap:balance">${
        lang === 'en'
          ? 'Sell the shovels, cross the chasm, anchor first: how much of each business law the evidence supports.'
          : 'ツルハシを売れ、キャズムを越えろ、<br>先に数字を出せ。<br>ビジネスの法則を、<br>証拠がどこまで支えているか。'
      }</div>
      <img src="${logo}" width="270" height="270" style="position:absolute;right:64px;top:130px">
      <div class="counts">${counts.map(([v, c]) => `<span class="vt" style="background:${VB[v]}">${esc(verdictLabel[v][lang])}<span class="n">${c}</span></span>`).join('')}</div>
      </body></html>`;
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
