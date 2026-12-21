// Downloads each law's picture from Wikimedia Commons into public/figures/<slug>.webp.
// The choice of picture and its credit live in data/figures.json; this only fetches and crops.
// Usage: npm run figures [-- <slug>]   (fetches every picture that is missing or whose entry changed, or the one named)
import { readFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { chartSvg } from './chart.mjs';
import sharp from 'sharp';
import { figureKey } from './figure-key.mjs';

const root = new URL('..', import.meta.url).pathname;
const only = process.argv[2];
const figures = JSON.parse(readFileSync(join(root, 'data/figures.json'), 'utf8'));
const out = join(root, 'public/figures');
if (!existsSync(out)) mkdirSync(out, { recursive: true });
const manifestPath = join(out, 'manifest.json');
const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const UA = 'business-laws-figures/1.0 (https://github.com/kanywst/business-laws)';
const SIZE = 320;

let n = 0;
let failed = 0;
for (const [slug, f] of Object.entries(figures)) {
  if (!f.file) continue;
  if (only && only !== slug) continue;
  const dest = join(out, `${slug}.webp`);
  if (!only && existsSync(dest) && manifest[slug] === figureKey(f)) continue;
  if (f.kind === 'chart') {
    await sharp(chartSvg(f.chart)).webp({ lossless: true }).toFile(dest);
    manifest[slug] = figureKey(f);
    n++;
    continue;
  }
  const title = f.file.startsWith('File:') ? f.file : `File:${f.file}`;
  const api = `https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=url&iiurlwidth=640&titles=${encodeURIComponent(title)}`;
  try {
    const info = await (await fetch(api, { headers: { 'User-Agent': UA } })).json();
    const page = Object.values(info.query.pages)[0];
    const url = page.imageinfo?.[0]?.thumburl ?? page.imageinfo?.[0]?.url;
    if (!url) throw new Error('no imageinfo');
    const res = await fetch(url, { headers: { 'User-Agent': UA } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    let img = sharp(buf).flatten({ background: '#ffffff' });
    if (f.crop) {
      // crop: [x, y, w, h] as fractions of the original, for pictures where the subject is small
      const { width, height } = await sharp(buf).metadata();
      const [x, y, w, h] = f.crop;
      img = sharp(await img.extract({ left: Math.round(x * width), top: Math.round(y * height), width: Math.round(w * width), height: Math.round(h * height) }).toBuffer());
    }
    const pipeline =
      f.kind === 'logo' || f.fit === 'contain'
        ? img.resize(SIZE, SIZE, { fit: 'contain', background: '#ffffff' })
        : img.resize(SIZE, SIZE, { fit: 'cover', position: f.focus === 'top' ? 'north' : 'centre' });
    writeFileSync(dest, await pipeline.webp({ quality: 78 }).toBuffer());
    manifest[slug] = figureKey(f);
    n++;
    console.log(`✓ ${slug}`);
  } catch (e) {
    failed++;
    console.error(`✗ ${slug}: ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 300));
}
const keep = Object.fromEntries(Object.entries(manifest).filter(([k]) => figures[k]?.file).sort());
writeFileSync(manifestPath, `${JSON.stringify(keep, null, 2)}\n`);
console.log(`fetched ${n} pictures${failed ? `, ${failed} failed` : ''}`);
if (failed) process.exit(1);
