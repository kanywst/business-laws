// Cut Literata and Public Sans down to Latin text and the axis ranges the site
// uses, keeping every OpenType feature. The woff2 files that font services
// ship drop small caps (smcp, c2sc) and the figure styles (lnum, onum), which
// is why these are built from the TTFs instead. Writes public/fonts/, which is
// not committed; `npm run dev` and `npm run build` call this first and it does
// nothing when the files are current.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';
import { LITERATA, PUBLIC_SANS, ttf } from './fonts.mjs';

const OUT = new URL('../public/fonts/', import.meta.url);

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => String.fromCodePoint(a + i)).join('');
// Basic Latin and Latin-1, the extra letters that names and romanised Japanese
// need, the Greek letters of statistics, typographic punctuation, and the
// arrows and signs used in the text.
// The build fails if a page uses a letter outside this (scripts/subset-fonts.mjs).
export const TEXT =
  range(0x20, 0x7e) +
  range(0xa0, 0xff) +
  'ĀāĒēĪīŌōŪūŒœŠšŽžıĆćČčŁłŃńŚśŹźŻżŘřĞğŞşİ' +
  'αβγδεηθκλμπρσφχωΔΣΩ' +
  '\u2009\u200a\u2010\u2011\u2013\u2014\u2018\u2019\u201a\u201c\u201d\u201e\u2020\u2021\u2022\u2026\u2030\u2032\u2033\u2039\u203a\u2044' +
  '\u20ac\u2116\u2122\u2190\u2191\u2192\u2193\u2194\u21a9\u2212\u2248\u2260\u2264\u2265';

export const FILES = [
  { out: 'literata.woff2', font: LITERATA.roman, axes: { wght: { min: 400, max: 700 }, opsz: { min: 12, max: 72 } } },
  { out: 'literata-italic.woff2', font: LITERATA.italic, axes: { wght: { min: 400, max: 600 }, opsz: { min: 12, max: 72 } } },
  { out: 'public-sans.woff2', font: PUBLIC_SANS, axes: { wght: { min: 400, max: 700 } } },
];

const self = await readFile(new URL(import.meta.url));
const stamp = createHash('sha256')
  .update(self)
  .update(JSON.stringify(FILES.map((f) => f.font.sha256)))
  .digest('hex');
const stampFile = new URL('.stamp', OUT);
const current =
  existsSync(stampFile) &&
  (await readFile(stampFile, 'utf8')) === stamp &&
  FILES.every((f) => existsSync(new URL(f.out, OUT)));

if (!current) {
  await mkdir(OUT, { recursive: true });
  for (const f of FILES) {
    const out = await subsetFont(await ttf(f.font), TEXT, { targetFormat: 'woff2', variationAxes: f.axes });
    await writeFile(new URL(f.out, OUT), out);
    console.log(`${f.out}: ${(out.length / 1024).toFixed(0)} KB`);
  }
  await writeFile(stampFile, stamp);
}
