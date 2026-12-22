// Makes the browser and home-screen icons from public/logo.svg: npm run icons
// favicon.svg is cropped to the head, so the eye and beak survive at 16px.
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const pub = new URL('../public/', import.meta.url).pathname;
const logo = readFileSync(`${pub}logo.svg`, 'utf8');
writeFileSync(`${pub}favicon.svg`, logo.replace('viewBox="0 0 256 256"', 'viewBox="50 4 202 202"'));

/** The whole parrot on white, with room around it: phones crop icons to a circle or a rounded square. */
async function icon(file, size, share) {
  const inner = Math.round(size * share);
  const bird = await sharp(Buffer.from(logo), { density: 300 }).resize(inner, inner).png().toBuffer();
  await sharp({ create: { width: size, height: size, channels: 3, background: '#ffffff' } })
    .composite([{ input: bird, gravity: 'centre' }])
    .png({ compressionLevel: 9, palette: true })
    .toFile(pub + file);
}
await icon('apple-touch-icon.png', 180, 0.78);
await icon('icon-192.png', 192, 0.78);
await icon('icon-512.png', 512, 0.78);
// "maskable" icons may lose everything outside the middle 80%
await icon('icon-maskable-512.png', 512, 0.6);
await sharp(readFileSync(`${pub}favicon.svg`), { density: 300 }).resize(48, 48).png().toFile(`${pub}favicon-48.png`);
console.log('wrote favicon.svg and 5 png icons');
