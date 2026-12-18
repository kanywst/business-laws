// The site's typefaces, from google/fonts at a pinned commit. Each TTF is
// checked against its SHA-256 and cached in .cache/fonts, so the build, the
// dev server and the share cards all use the same bytes.
//   Literata        text, headings, sayings and small-caps labels (Latin)
//   Public Sans     interface: navigation, filters, tables, axis labels
//   Shippori Mincho Japanese headings and sayings
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const COMMIT = 'ff5f6bca9517e1875f133deba6cc680c1212a936';
// outside node_modules, so npm ci keeps it and CI can cache it
const CACHE = new URL('../.cache/fonts/', import.meta.url).pathname;

export const LITERATA = {
  roman: { dir: 'literata', file: 'Literata[opsz,wght].ttf', sha256: 'b41138c9373112f32abb589cc22e8674b06ed4048b0c513be922bdd26f274440' },
  italic: { dir: 'literata', file: 'Literata-Italic[opsz,wght].ttf', sha256: 'd483dfaeba9cbf4ce71d32a52ee65df82f7e35b15fff8d1011cdb242d1fcd465' },
};
export const PUBLIC_SANS = { dir: 'publicsans', file: 'PublicSans[wght].ttf', sha256: 'd75a7dc1a27eb9e336d5b33f55489d2ecb5621bf694d5c43b2415bce2ca830a8' };
export const MINCHO = [
  { weight: 600, dir: 'shipporimincho', file: 'ShipporiMincho-SemiBold.ttf', sha256: 'bc7925544894a91466449adb73c6d943f50c3e53eb1c74d0673fe2dbafcd4d2d' },
  { weight: 800, dir: 'shipporimincho', file: 'ShipporiMincho-ExtraBold.ttf', sha256: 'bdb787644b4b347e9a7efdd576f0d16ee4528cc9b5c86d23e06fa1a14ae0444c' },
];

const sha = (buf) => createHash('sha256').update(buf).digest('hex');

/** The font's bytes, downloading it on first use. */
export async function ttf({ dir, file, sha256 }) {
  const path = join(CACHE, file);
  if (existsSync(path)) {
    const buf = await readFile(path);
    if (sha(buf) === sha256) return buf;
  }
  const url = `https://raw.githubusercontent.com/google/fonts/${COMMIT}/ofl/${dir}/${encodeURIComponent(file)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  const buf = Buffer.from(await res.arrayBuffer());
  if (sha(buf) !== sha256) throw new Error(`${file}: checksum mismatch`);
  await mkdir(CACHE, { recursive: true });
  await writeFile(path, buf);
  return buf;
}

/** Local path of a font, downloading it first if needed. */
export async function ttfPath(font) {
  await ttf(font);
  return join(CACHE, font.file);
}
