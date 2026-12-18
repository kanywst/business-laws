// Draws the overview map used at the top of the README (docs/map-light.svg, docs/map-dark.svg)
// from content/laws/en and src/emblems. `--check` fails if the committed files are stale.
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const check = process.argv.includes('--check');

type Law = { slug: string; title: string; domain: string; evidence: string };
const laws: Law[] = readdirSync(join(root, 'content/laws/en'))
  .filter((f) => f.endsWith('.md'))
  .map((f) => {
    const fm = parse(readFileSync(join(root, 'content/laws/en', f), 'utf8').split('---')[1]) as Record<string, string>;
    return { slug: f.replace(/\.md$/, ''), title: fm.title, domain: fm.domain, evidence: fm.evidence };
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

const themes = {
  light: {
    paper: '#f3efe6', card: '#fbf9f4', ink: '#1a1714', ink2: '#4a443c', ink3: '#7a7265', off: '#d6cebd',
    d: { market: ['#c43d24', '#f8dcd3'], innovation: ['#a87300', '#f8ebc6'], organization: ['#3a7535', '#dcebd5'], decision: ['#5539ad', '#e3ddf5'], marketing: ['#ad2d72', '#f5dae7'], risk: ['#0d6f75', '#d0eaeb'] } as Record<string, string[]>,
  },
  dark: {
    paper: '#14120f', card: '#1f1c18', ink: '#ece6da', ink2: '#bdb5a7', ink3: '#8a8275', off: '#3a342c',
    d: { market: ['#ff9d86', '#4a1e15'], innovation: ['#f2c561', '#3f2f08'], organization: ['#9fd796', '#1d3a1a'], decision: ['#bfb0ff', '#2c2252'], marketing: ['#ff9cce', '#47182f'], risk: ['#82d6db', '#0f3638'] } as Record<string, string[]>,
  },
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const FONT = "ui-sans-serif, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
const MONO = "ui-monospace, SFMono-Regular, Menlo, monospace";

function emblem(slug: string, x: number, y: number, size: number, card: string) {
  const raw = readFileSync(join(root, 'src/emblems', `${slug}.svg`), 'utf8');
  const inner = raw.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  return `<svg x="${x}" y="${y}" width="${size}" height="${size}" viewBox="0 0 48 48">${inner
    .replace(/class="hi"/g, `fill="${card}"`)
    .replace(/var\(--card\)/g, card)}</svg>`;
}

function wrap(title: string, max = 16) {
  const words = title.split(' ');
  const lines: string[] = [''];
  for (const w of words) {
    const cur = lines[lines.length - 1];
    if ((cur + ' ' + w).trim().length > max && cur) lines.push(w);
    else lines[lines.length - 1] = (cur + ' ' + w).trim();
  }
  return lines.slice(0, 2);
}

function draw(theme: keyof typeof themes) {
  const T = themes[theme];
  const W = 1200;
  const PAD = 40;
  const GAP = 16;
  const colW = (W - PAD * 2 - GAP) / 2;
  const perRow = 4;
  const tileW = (colW - 32 - 10 * (perRow - 1)) / perRow;
  const tileH = 150;
  let y = 128;
  let body = '';
  for (let r = 0; r < 3; r++) {
    const pair = DOMAINS.slice(r * 2, r * 2 + 2);
    const rowsNeeded = Math.max(...pair.map(([d]) => Math.ceil(laws.filter((l) => l.domain === d).length / perRow)), 1);
    const panelH = 60 + rowsNeeded * (tileH + 10) + 8;
    pair.forEach(([d, label], i) => {
      const [dk, dt] = T.d[d];
      const x0 = PAD + i * (colW + GAP);
      const items = laws.filter((l) => l.domain === d).sort((a, b) => RANK[b.evidence] - RANK[a.evidence] || a.title.localeCompare(b.title));
      body += `<rect x="${x0}" y="${y}" width="${colW}" height="${panelH}" rx="16" fill="${dt}"/>`;
      body += `<text x="${x0 + 18}" y="${y + 36}" font-family="${FONT}" font-size="19" font-weight="700" fill="${dk}">${esc(label)}</text>`;
      body += `<text x="${x0 + colW - 18}" y="${y + 36}" text-anchor="end" font-family="${MONO}" font-size="13" fill="${dk}">${items.length}</text>`;
      items.forEach((l, k) => {
        const tx = x0 + 16 + (k % perRow) * (tileW + 10);
        const ty = y + 54 + Math.floor(k / perRow) * (tileH + 10);
        body += `<rect x="${tx}" y="${ty}" width="${tileW}" height="${tileH}" rx="11" fill="${T.card}"/>`;
        body += `<rect x="${tx + 8}" y="${ty + 8}" width="${tileW - 16}" height="68" rx="8" fill="${dt}"/>`;
        body += `<g color="${dk}" fill="${dk}" style="color:${dk}">${emblem(l.slug, tx + tileW / 2 - 28, ty + 14, 56, T.card).replace(/currentColor/g, dk)}</g>`;
        wrap(l.title).forEach((line, li) => {
          body += `<text x="${tx + 10}" y="${ty + 96 + li * 17}" font-family="${FONT}" font-size="13" font-weight="600" fill="${T.ink}">${esc(line)}</text>`;
        });
        const filled = RANK[l.evidence];
        for (let s = 0; s < 3; s++) {
          const sx = tx + 10 + s * 20;
          const sy = ty + tileH - 18;
          body +=
            l.evidence === 'unverified'
              ? `<rect x="${sx}" y="${sy}" width="17" height="7" rx="2" fill="none" stroke="${T.ink3}" stroke-width="1.2" stroke-dasharray="2.5 2"/>`
              : `<rect x="${sx}" y="${sy}" width="17" height="7" rx="2" fill="${s < filled ? T.ink : T.off}"/>`;
        }
      });
    });
    y += panelH + GAP;
  }
  const H = y + 40;
  const legend = [['strong', 'Strong'], ['moderate', 'Moderate'], ['weak', 'Weak'], ['unverified', 'Untested']]
    .map(([k, lab], i) => {
      const lx = W - PAD - 560 + i * 140;
      let m = '';
      for (let s = 0; s < 3; s++)
        m += k === 'unverified'
          ? `<rect x="${lx + s * 15}" y="88" width="12" height="7" rx="2" fill="none" stroke="${T.ink3}" stroke-width="1.2" stroke-dasharray="2.5 2"/>`
          : `<rect x="${lx + s * 15}" y="88" width="12" height="7" rx="2" fill="${s < RANK[k] ? T.ink : T.off}"/>`;
      return `${m}<text x="${lx + 52}" y="95" font-family="${MONO}" font-size="12" fill="${T.ink2}">${lab}</text>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Map of ${laws.length} business laws by domain and evidence strength">
<rect width="${W}" height="${H}" rx="20" fill="${T.paper}"/>
<g transform="translate(${PAD} 38)"><rect width="34" height="34" rx="8" fill="${T.ink}"/><g transform="scale(1.0625)"><path d="M5.2 13.4a4.6 4.6 0 1 1 8.6 2.3L10.2 24H6.6l2.9-6.1a4.6 4.6 0 0 1-4.3-4.5Z" fill="${T.paper}"/><rect x="16.5" y="18" width="3" height="6" rx="0.6" fill="${T.paper}"/><rect x="21" y="14" width="3" height="10" rx="0.6" fill="${T.paper}"/><rect x="26" y="9.8" width="2.6" height="13.7" rx="0.6" fill="none" stroke="${T.paper}" stroke-width="1.1" stroke-dasharray="2 1.4"/></g></g>
<text x="${PAD + 48}" y="62" font-family="${FONT}" font-size="28" font-weight="800" fill="${T.ink}">Business Laws</text>
<text x="${PAD + 48}" y="88" font-family="${MONO}" font-size="13" letter-spacing="1.5" fill="${T.ink3}">HOW TRUE IS IT? · ${laws.length} LAWS</text>
${legend}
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
