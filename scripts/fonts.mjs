// Typefaces for the share cards (the site itself uses the system fonts), from
// google/fonts at a pinned commit. Each TTF is checked against its SHA-256 and
// cached in .cache/fonts, so every machine renders the same cards.
//   Public Sans    Latin
//   BIZ UDPGothic  Japanese
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const COMMIT = 'ff5f6bca9517e1875f133deba6cc680c1212a936';
// outside node_modules, so npm ci keeps it and CI can cache it
const CACHE = new URL('../.cache/fonts/', import.meta.url).pathname;

export const PUBLIC_SANS = { dir: 'publicsans', file: 'PublicSans[wght].ttf', sha256: 'd75a7dc1a27eb9e336d5b33f55489d2ecb5621bf694d5c43b2415bce2ca830a8' };
export const UD_GOTHIC = {
  400: { dir: 'bizudpgothic', file: 'BIZUDPGothic-Regular.ttf', sha256: '258d7156c165f2ff774b6efee637c22c3b950de0d8a10e501137061bc8085d01' },
  700: { dir: 'bizudpgothic', file: 'BIZUDPGothic-Bold.ttf', sha256: '30eba52fc837e8b62c97d4b82e6706583149fb7294e3712dd71a655eaea80a90' },
};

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
