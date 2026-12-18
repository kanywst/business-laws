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

const themes = {
  light: {
    paper: '#f6f5f1', ink: '#161615', ink2: '#4a4945', ink3: '#7c7a74', rule: '#cfcdc5', off: '#d3d1c9', accent: '#b02a1c',
    d: { market: '#b8452c', innovation: '#a07408', organization: '#3d7043', decision: '#4b4a9e', marketing: '#9e3768', risk: '#1f6b70' } as Record<string, string>,
  },
  dark: {
    paper: '#121211', ink: '#e8e6e0', ink2: '#b4b1a9', ink3: '#85827b', rule: '#36352f', off: '#393833', accent: '#f07a64',
    d: { market: '#ef8f76', innovation: '#e0b552', organization: '#8fc48f', decision: '#a9a6f0', marketing: '#ec8fbd', risk: '#78c3c7' } as Record<string, string>,
  },
};
// the same five marks as src/components/VerdictGlyph.astro, drawn on a 16-unit grid
const GLYPH: Record<string, string> = {
  holds: '<circle cx="8" cy="8" r="6.5" fill="C"/>',
  partly: '<circle cx="8" cy="8" r="6" fill="none" stroke="C" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 0 0 13Z" fill="C"/>',
  overstated: '<circle cx="8" cy="8" r="6" fill="none" stroke="C" stroke-width="1.5"/><path d="M8 8V1.5A6.5 6.5 0 0 1 14.5 8Z" fill="C"/>',
  myth: '<circle cx="8" cy="8" r="6" fill="none" stroke="C" stroke-width="1.5"/>',
  untested: '<circle cx="8" cy="8" r="6" fill="none" stroke="C" stroke-width="1.5" stroke-dasharray="2.2 2"/>',
};
/** a verdict mark of the given size whose left edge is at x and centre at y */
const glyph = (v: string, x: number, y: number, size: number, color: string) =>
  `<g transform="translate(${x} ${y - size / 2}) scale(${size / 16})">${GLYPH[v].replaceAll('"C"', `"${color}"`)}</g>`;
const VERDICT_ORDER = ['holds', 'partly', 'overstated', 'myth', 'untested'];

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const SERIF = "Georgia, 'Times New Roman', serif";

const LEGEND: Record<string, string> = { holds: 'holds up', partly: 'partly true', overstated: 'overstated', myth: 'mostly myth', untested: 'untested' };
/** right-aligned legend ending at x: the bars, then each verdict mark */
function legend(T: (typeof themes)[keyof typeof themes], right: number) {
  const charW = 5.9;
  const items = VERDICT_ORDER.map((v) => ({ v, w: 14 + LEGEND[v].length * charW + 16 }));
  let x = right - items.reduce((a, i) => a + i.w, 0);
  let out = `<text x="${x - 12}" y="98" text-anchor="end" font-family="${SERIF}" font-size="13" font-style="italic" fill="${T.ink3}">bars: strength of evidence</text>`;
  for (const { v, w } of items) {
    const bad = v === 'myth' || v === 'overstated';
    out += glyph(v, x, 94, 10, bad ? T.accent : T.ink2);
    out += `<text x="${x + 14}" y="98" font-family="${SERIF}" font-size="13" font-style="italic" fill="${T.ink3}">${LEGEND[v]}</text>`;
    x += w;
  }
  return out;
}

function draw(theme: keyof typeof themes) {
  const T = themes[theme];
  const W = 1200;
  const PAD = 48;
  const GAP = 40;
  const cols = 3;
  const colW = (W - PAD * 2 - GAP * (cols - 1)) / cols;
  const LINE = 30;
  let body = '';
  let y0 = 150;
  for (let r = 0; r < 2; r++) {
    const row = DOMAINS.slice(r * cols, r * cols + cols);
    const rows = Math.max(...row.map(([d]) => laws.filter((l) => l.domain === d).length));
    row.forEach(([d, label], i) => {
      const x0 = PAD + i * (colW + GAP);
      const items = laws.filter((l) => l.domain === d).sort((a, b) => RANK[b.evidence] - RANK[a.evidence] || a.title.localeCompare(b.title));
      body += `<rect x="${x0}" y="${y0 - 11}" width="9" height="9" fill="${T.d[d]}"/>`;
      body += `<text x="${x0 + 16}" y="${y0}" font-family="${SERIF}" font-size="19" fill="${T.ink}">${esc(label)}</text>`;
      body += `<text x="${x0 + colW}" y="${y0}" text-anchor="end" font-family="${SERIF}" font-size="13" fill="${T.ink3}">${items.length}</text>`;
      body += `<rect x="${x0}" y="${y0 + 9}" width="${colW}" height="1.2" fill="${T.ink}"/>`;
      items.forEach((l, k) => {
        const ly = y0 + 9 + (k + 1) * LINE;
        const title = l.title.length > 30 ? `${l.title.slice(0, 29)}…` : l.title;
        body += `<text x="${x0}" y="${ly - 10}" font-family="${SERIF}" font-size="15" fill="${T.ink}">${esc(title)}</text>`;
        const filled = RANK[l.evidence];
        for (let s = 0; s < 3; s++) {
          const sx = x0 + colW - 36 + s * 5;
          body += l.evidence === 'unverified'
            ? `<rect x="${sx + 0.5}" y="${ly - 20.5}" width="2.5" height="10" fill="none" stroke="${T.ink3}" stroke-width="0.8"/>`
            : `<rect x="${sx}" y="${ly - 21}" width="3" height="11" fill="${s < filled ? T.ink : T.off}"/>`;
        }
        const bad = l.verdict === 'myth' || l.verdict === 'overstated';
        body += glyph(l.verdict, x0 + colW - 11, ly - 15, 11, bad ? T.accent : T.ink2);
        body += `<rect x="${x0}" y="${ly}" width="${colW}" height="0.8" fill="${T.rule}"/>`;
      });
    });
    y0 += 9 + rows * LINE + 56;
  }
  const H = y0 - 10;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Index of ${laws.length} business laws by domain, with evidence strength and verdict">
<rect width="${W}" height="${H}" fill="${T.paper}"/>
<text x="${PAD}" y="70" font-family="${SERIF}" font-size="38" font-weight="700" letter-spacing="-0.5" fill="${T.ink}">Business Laws</text>
<text x="${PAD}" y="98" font-family="${SERIF}" font-size="15" font-style="italic" fill="${T.ink3}">How true is it? ${laws.length} laws</text>
${legend(T, W - PAD)}
<rect x="${PAD}" y="110" width="${W - PAD * 2}" height="1" fill="${T.ink}"/><rect x="${PAD}" y="113" width="${W - PAD * 2}" height="1" fill="${T.ink}"/>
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
