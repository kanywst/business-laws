// Screenshot helper for local visual checks: node scripts/shot.mjs <url> <out.png> [width] [height] [dark]
import { chromium } from 'playwright';
const [url, out, w = '1280', h = '900', dark] = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, colorScheme: dark ? 'dark' : 'light', deviceScaleFactor: 1 });
await page.goto(url, { waitUntil: 'networkidle' });
await page.screenshot({ path: out, fullPage: true });
await browser.close();
