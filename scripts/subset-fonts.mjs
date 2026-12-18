// Japanese pages set headings and sayings in Shippori Mincho. The full font is
// 8 MB a weight, and the unicode-range split that font services use still means
// 70 to 100 requests a page. After the build, this collects every character
// that appears in a heading or saying on a Japanese page, cuts each weight down
// to those characters and writes one small woff2 per weight into dist/fonts/.
// Body text uses the system's Japanese gothic, so it needs no web font.
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parse } from 'node-html-parser';
import subsetFont from 'subset-font';
import { MINCHO, ttf } from './fonts.mjs';
import { TEXT as LATIN } from './latin-fonts.mjs';

const DIST = 'dist';
// classes rendered in Shippori Mincho on Japanese pages (see global.css)
const SELECTOR = '.head, .saying, .initial';
// always include these so headings built in the browser (search results) and
// common punctuation never fall back mid-word
const ALWAYS =
  ' !"#$%&\'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~' +
  '　、。，．・：；？！ー〜「」『』（）［］【】〈〉《》…‥―–—‐’“”%＋－×÷＝';

async function* htmlFiles(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* htmlFiles(p);
    else if (e.name.endsWith('.html')) yield p;
  }
}

// every letter on every page must be in the Latin subset (or be Japanese),
// so no word is set half in Literata and half in Georgia
const latin = new Set(LATIN);
const missing = new Map();
for await (const f of htmlFiles(DIST)) {
  const body = parse(await readFile(f, 'utf8')).querySelector('body');
  for (const c of body?.textContent ?? '') {
    const cp = c.codePointAt(0);
    if (cp < 0x2e80 && /[\p{L}\p{N}]/u.test(c) && !latin.has(c)) missing.set(c, f);
  }
}
if (missing.size) {
  for (const [c, f] of missing) console.error(`✗ ${c} (U+${c.codePointAt(0).toString(16)}) in ${f}: add it to TEXT in scripts/latin-fonts.mjs`);
  process.exit(1);
}

const chars = new Set(ALWAYS);
let pages = 0;
for await (const f of htmlFiles(join(DIST, 'ja'))) {
  pages++;
  const root = parse(await readFile(f, 'utf8'));
  for (const el of root.querySelectorAll(SELECTOR)) for (const c of el.textContent) chars.add(c);
}
// search results render law titles and sayings from the index
const index = JSON.parse(await readFile(join(DIST, 'ja', 'search-index.json'), 'utf8'));
for (const e of index) for (const c of `${e.title ?? ''}${e.phrase ?? ''}`) chars.add(c);
const text = [...chars].join('');

await mkdir(join(DIST, 'fonts'), { recursive: true });
for (const font of MINCHO) {
  const out = await subsetFont(await ttf(font), text, { targetFormat: 'woff2' });
  await writeFile(join(DIST, 'fonts', `shippori-mincho-${font.weight}.woff2`), out);
  console.log(`shippori-mincho-${font.weight}.woff2: ${(out.length / 1024).toFixed(0)} KB`);
}
console.log(`✓ ${chars.size} characters from ${pages} Japanese pages`);
