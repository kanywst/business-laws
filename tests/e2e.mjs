// End-to-end checks against a built site: search, filters and sorting,
// compare, language switch, citations, theme, no web fonts, links and phone layout.
//   npm run build && npx astro preview --port 4322 &   then   npm run e2e
// Point it at another copy with B=https://kanywst.github.io/business-laws
import { chromium } from 'playwright';
import { readdirSync, readFileSync } from 'node:fs';

const B = process.env.B ?? 'http://localhost:4322/business-laws';
// expected counts come from the entries, so adding a law does not break the checks
const lawDir = new URL('../content/laws/en/', import.meta.url);
const verdicts = readdirSync(lawDir).filter((f) => f.endsWith('.md')).map((f) => readFileSync(new URL(f, lawDir), 'utf8').match(/^verdict: (\w+)/m)?.[1]);
const total = verdicts.length;
const overstated = verdicts.filter((v) => v === 'overstated').length;
const ok = (c, m) => { console.log(`${c ? '✓' : '✗'} ${m}`); if (!c) process.exitCode = 1; };
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
const errors = [];
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
page.on('pageerror', (e) => errors.push(e.message));

await page.goto(`${B}/`);
await page.keyboard.press('/');
await page.fill('#search-input', 'ツルハシ');
await page.locator('#search-results li').first().waitFor({ timeout: 10000 }).catch(() => {});
ok((await page.locator('#search-results li').count()) >= 1, 'search: katakana query');
for (const [q, want, m] of [['anchorng', /^Anchoring/, 'one letter missing'], ['jam choice', /^Choice Overload/, 'words in any order'], ['hiring', /^(The )?(Halo Effect|Fundamental Attribution|Dilbert|Job)/, 'a decision'], ['zzzzqq', null, 'nonsense finds nothing']]) {
  await page.fill('#search-input', q);
  await page.waitForTimeout(150);
  const first = await page.locator('#search-results li .head').first().innerText({ timeout: 1000 }).catch(() => null);
  ok(want ? want.test(first ?? '') : first === null, `search: ${m} (${q} -> ${first})`);
}
await page.fill('#search-input', 'kahneman');
await page.waitForFunction(() => document.querySelector('#search-results li')?.textContent?.match(/Kahneman|Anchoring|Prospect|Peak|Planning|Framing/i), null, { timeout: 10000 }).catch(() => {});
ok((await page.locator('#search-results li').count()) >= 1, 'search: person');
ok((await page.getAttribute('#search-input', 'aria-activedescendant')) === 'sr-0', 'combobox: active descendant set');
ok((await page.locator('#search-results a').count()) === 0, 'options contain no links');
await page.keyboard.press('Enter');
await page.waitForURL(/\/laws\/[a-z]/);
ok(true, `search Enter -> ${page.url().replace(B, '')}`);

await page.goto(`${B}/laws/?verdict=overstated`);
ok((await page.locator('#rows tr:not([hidden])').count()) === overstated, `filter from URL: overstated = ${overstated}`);
await page.click('#reset');
ok((await page.locator('#rows tr:not([hidden])').count()) === total, `reset shows ${total}`);
await page.click('th[data-sort="evidence"] button');
ok((await page.getAttribute('th[data-sort="evidence"]', 'aria-sort')) === 'descending', 'sort by evidence: aria-sort descending');
ok((await page.locator('#rows tr').first().getAttribute('data-evidence')) === 'strong', 'strongest evidence first');
ok(page.url().includes('sort=evidence:desc') || page.url().includes('sort=evidence%3Adesc'), 'sort kept in URL');

await page.goto(`${B}/compare/?l=anchoring,framing-effect,peak-end-rule`);
ok((await page.locator('#board [data-rendered]').count()) === 3, 'compare: 3 columns');

ok(await page.evaluate(() => document.getElementById('board').getBoundingClientRect().top < document.getElementById('pairings-h').getBoundingClientRect().top), 'compare: board above the suggested pairings');

await page.goto(`${B}/`);
const cells = await page.$$eval('.matrix td a', (as) => as.map((a) => [a.href, Number(a.textContent)]));
ok(cells.reduce((n, [, c]) => n + c, 0) === total, `home: table counts add up to ${total}`);
await page.goto(cells[0][0]);
ok((await page.locator('#rows tr:not([hidden])').count()) === cells[0][1], 'home: a count opens that many laws');

await page.goto(`${B}/laws/choice-overload/?x=1#sources`);
await page.click('[data-lang-switch]');
ok(page.url().includes('/ja/laws/choice-overload/?x=1#sources'), 'language switch keeps query and hash');

await page.goto(`${B}/laws/choice-overload/`);
await page.hover('.prose-law .cite >> nth=0');
ok(await page.locator('#cite-pop').isVisible(), 'citation popover on hover');
ok((await page.locator('#cite-pop').innerText()).length > 10, 'popover has source text');
ok((await page.locator('.prose-law .cite >> nth=0').getAttribute('aria-describedby')) === 'cite-pop', 'cite described by popover');
await page.keyboard.press('Escape');
ok(!(await page.locator('#cite-pop').isVisible()), 'Esc hides popover');
const back = await page.locator('.source-row a[href^="#ref-"]').first().getAttribute('href');
ok((await page.locator(back).count()) === 1, `back-link target exists (${back})`);
ok((await page.locator('aside .figure img').count()) === 1, 'law picture rendered');

await page.emulateMedia({ colorScheme: 'light' });
await page.evaluate(() => localStorage.removeItem('theme'));
await page.reload();
const t = async () => page.evaluate(() => [document.documentElement.dataset.theme, document.documentElement.classList.contains('dark')]);
ok(JSON.stringify(await t()) === '["auto",false]', 'theme auto');
await page.click('#theme-toggle');
ok(JSON.stringify(await t()) === '["light",false]', 'theme light');
await page.click('#theme-toggle');
ok(JSON.stringify(await t()) === '["dark",true]', 'theme dark');
await page.reload();
ok(JSON.stringify(await t()) === '["dark",true]', 'theme persists');
await page.click('#theme-toggle');
ok(JSON.stringify(await t()) === '["auto",false]', 'theme back to auto');

// the site uses system fonts only: a page fetches no web fonts
const fontReqs = [];
const fp = await browser.newPage();
fp.on('request', (r) => r.resourceType() === 'font' && fontReqs.push(r.url()));
await fp.goto(`${B}/ja/laws/peak-end-rule/`, { waitUntil: 'networkidle' });
ok(fontReqs.length === 0, `ja font requests: ${fontReqs.length} (${fontReqs.map((u) => u.split('/').pop()).join(', ')})`);
await fp.close();

// internal links
const seen = new Set(); const bad = [];
const queue = [`${B}/`, `${B}/ja/`];
while (queue.length) {
  const u = queue.shift();
  if (seen.has(u)) continue; seen.add(u);
  const r = await page.goto(u);
  if (!r || r.status() !== 200) { bad.push(`${r?.status()} ${u}`); continue; }
  const hrefs = await page.$$eval('a[href]', (as) => as.map((a) => a.href).filter((h) => typeof h === 'string'));
  for (const h of hrefs) { const x = h.split('#')[0].split('?')[0]; if (x.startsWith(B) && !seen.has(x) && !x.endsWith('.png') && !x.endsWith('.xml') && !x.endsWith('.json')) queue.push(x); }
}
ok(bad.length === 0, `internal links: ${seen.size} pages, broken ${bad.length} ${bad.join(' ')}`);

// phones: no page scrolls sideways at 390px or 320px
for (const width of [390, 320]) {
  const m = await browser.newPage({ viewport: { width, height: 800 } });
  const over = [];
  for (const u of [...seen, `${B}/compare/?l=anchoring,framing-effect`, `${B}/ja/compare/?l=anchoring,framing-effect,peak-end-rule`]) {
    await m.goto(u);
    const w = await m.evaluate(() => document.documentElement.scrollWidth);
    if (w > width) over.push(`${u.replace(B, '')}=${w}`);
  }
  ok(over.length === 0, `mobile overflow at ${width}px: ${over.slice(0, 5).join(' ') || 'none'}`);
  await m.close();
}

// phones: the advice comes before the facts box
{
  const m = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await m.goto(`${B}/laws/choice-overload/`);
  ok(await m.evaluate(() => document.querySelector('article h2').getBoundingClientRect().top < document.querySelector('article aside').getBoundingClientRect().top), 'phone: what to do is above the facts box');
  await m.close();
}

// the logo and every icon the browser is pointed at exist
await page.goto(`${B}/`);
ok(await page.evaluate(() => [...document.querySelectorAll('img[src$="logo.svg"]')].every((i) => i.complete && i.naturalWidth > 0)), 'logo loads');
const manifestUrl = await page.$eval('link[rel=manifest]', (l) => l.href);
const icons = [...(await page.$$eval('link[rel*=icon]', (ls) => ls.map((l) => l.href))), ...(await (await page.request.get(manifestUrl)).json()).icons.map((i) => new URL(i.src, manifestUrl).href)];
const lost = [];
for (const u of icons) if (!(await page.request.get(u)).ok()) lost.push(u);
ok(icons.length === 6 && lost.length === 0, `icons: ${icons.length}, missing ${lost.length} ${lost.join(' ')}`);

// long pages: every jump link has a target
for (const [u, sel] of [['/timeline/', '#periods a'], ['/ja/timeline/', '#periods a'], ['/glossary/', 'a[href="#terms"], #terms a'], ['/ja/glossary/', 'a[href="#terms"], #terms a']]) {
  await page.goto(`${B}${u}`);
  const [n, missing] = await page.$$eval(sel, (as) => [as.length, as.filter((a) => !document.getElementById(decodeURIComponent(a.hash.slice(1)))).length]);
  ok(n > 0 && missing === 0, `jump links on ${u}: ${n}, without a target ${missing}`);
}

// touch: the first tap on a citation shows the source in place, a second tap jumps to the list
const tctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const tp = await tctx.newPage();
await tp.goto(`${B}/laws/anchoring/`);
const tc = tp.locator('.prose-law .cite').first();
await tc.scrollIntoViewIfNeeded();
await tc.tap();
await tp.waitForTimeout(300);
ok((await tp.locator('#cite-pop').isVisible()) && (await tp.evaluate(() => location.hash)) === '', 'touch: first tap on a citation shows the popover');
await tc.tap();
await tp.waitForURL(/#src-/);
ok(true, 'touch: second tap jumps to the source');
let tw = true;
for (const u of [`${B}/laws/anchoring/`, `${B}/ja/laws/anchoring/`]) {
  await tp.goto(u);
  tw &&= await tp.evaluate(() => [...document.querySelectorAll('.prose-law .cite')].map((a) => a.getBoundingClientRect()).every((r) => r.width >= 24 && r.height >= 24));
}
ok(tw, 'touch: citation targets at least 24px (en, ja)');
ok(await tp.evaluate(() => !!document.getElementById('search-open').getAttribute('aria-label')), 'touch: search button has a name');
await tctx.close();
ok(errors.length === 0, `console errors: ${errors.length} ${errors.slice(0, 3).join(' | ')}`);
await browser.close();
