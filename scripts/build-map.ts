// Draws the overview map used at the top of the README (docs/map-light.svg, docs/map-dark.svg)
// from content/laws/en. `--check` fails if the committed files are stale.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const check = process.argv.includes('--check');

type Law = { slug: string; title: string; domain: string; evidence: string; verdict: string };
const laws: Law[] = readdirSync(join(root, 'content/laws/en'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const fm = parse(readFileSync(join(root, 'content/laws/en', f), 'utf8').split('---')[1]) as Record<string, string>;
    return { slug: f.replace(/\.md$/, ''), title: fm.title, domain: fm.domain, evidence: fm.evidence, verdict: fm.verdict };
  });

const DOMAINS: [string, string][] = [
  ['market', 'Markets & competition'],
  ['organization', 'Organizations & people'],
  ['decision', 'Decisions & bias'],
  ['marketing', 'Marketing & consumers'],
  ['innovation', 'Innovation'],
  ['risk', 'Risk & uncertainty'],
];
const RANK: Record<string, number> = { strong: 3, moderate: 2, weak: 1, unverified: 0 };

// the same tokens as src/styles/global.css
const themes = {
  light: {
    paper: '#ffffff', ink: '#16181d', ink3: '#636a76', rule: '#d6d9df',
    v: { holds: '#d7efd3', partly: '#fff0bf', overstated: '#fddcc0', myth: '#f7cfcf', untested: '#eceef1' } as Record<string, string>,
  },
  dark: {
    paper: '#121417', ink: '#e7e9ed', ink3: '#8e95a1', rule: '#343944',
    v: { holds: '#20402a', partly: '#45401f', overstated: '#4a3320', myth: '#4d2424', untested: '#2b2f36' } as Record<string, string>,
  },
};
const VERDICT: Record<string, string> = { holds: 'Holds up', partly: 'Partly true', overstated: 'Overstated', myth: 'Mostly myth', untested: 'Untested' };

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SANS = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";
// rough advance width of 12px semibold sans, enough to size a tag
const tagW = (s: string) => Math.round(s.length * 6.9 + 12);

function draw(theme: keyof typeof themes) {
  const T = themes[theme];
  const W = 1200;
  const PAD = 40;
  const GAP = 40;
  const cols = 3;
  const colW = (W - PAD * 2 - GAP * (cols - 1)) / cols;
  const LINE = 30;
  let body = '';
  let y0 = 118;
  for (let r = 0; r < 2; r++) {
    const row = DOMAINS.slice(r * cols, r * cols + cols);
    const rows = Math.max(...row.map(([d]) => laws.filter((l) => l.domain === d).length));
    row.forEach(([d, label], i) => {
      const x0 = PAD + i * (colW + GAP);
      const items = laws.filter((l) => l.domain === d).sort((a, b) => RANK[b.evidence] - RANK[a.evidence] || a.title.localeCompare(b.title));
      body += `<text x="${x0}" y="${y0}" font-family="${SANS}" font-size="17" font-weight="700" fill="${T.ink}">${esc(label)} <tspan font-weight="400" fill="${T.ink3}">(${items.length})</tspan></text>`;
      body += `<rect x="${x0}" y="${y0 + 9}" width="${colW}" height="1" fill="${T.rule}"/>`;
      items.forEach((l, k) => {
        const ly = y0 + 9 + (k + 1) * LINE;
        const word = VERDICT[l.verdict];
        const tw = tagW(word);
        const room = Math.floor((colW - tw - 12) / 7.6);
        const title = l.title.length > room ? `${l.title.slice(0, room - 1)}…` : l.title;
        body += `<text x="${x0}" y="${ly - 10}" font-family="${SANS}" font-size="15" fill="${T.ink}">${esc(title)}</text>`;
        body += `<rect x="${x0 + colW - tw}" y="${ly - 25}" width="${tw}" height="20" rx="3" fill="${T.v[l.verdict]}"/>`;
        body += `<text x="${x0 + colW - tw / 2}" y="${ly - 11}" text-anchor="middle" font-family="${SANS}" font-size="12" font-weight="600" fill="${T.ink}">${word}</text>`;
        body += `<rect x="${x0}" y="${ly}" width="${colW}" height="1" fill="${T.rule}"/>`;
      });
    });
    y0 += 9 + rows * LINE + 52;
  }
  const H = y0 - 16;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${laws.length} business laws by domain, each with its verdict">
<rect width="${W}" height="${H}" fill="${T.paper}"/>
<text x="${PAD}" y="56" font-family="${SANS}" font-size="28" font-weight="700" fill="${T.ink}">Business Laws</text>
<text x="${PAD}" y="80" font-family="${SANS}" font-size="14" fill="${T.ink3}">${laws.length} laws by domain, strongest evidence first in each list</text>
${body}
</svg>
`;
}

let stale = false;
for (const theme of ['light', 'dark'] as const) {
  const out = join(root, `docs/map-${theme}.svg`);
  const svg = draw(theme);
  if (check) {
    if (!existsSync(out) || readFileSync(out, 'utf8') !== svg) {
      console.error(`✗ docs/map-${theme}.svg is out of date. Run npm run map.`);
      stale = true;
    }
  } else {
    writeFileSync(out, svg);
    console.log(`wrote docs/map-${theme}.svg (${laws.length} laws)`);
  }
}
if (stale) process.exit(1);
if (check) console.log('✓ map is up to date');
