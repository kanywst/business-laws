// Structural gate for content/. Runs in CI before the build.
// Checks the frontmatter against src/schema.ts and the cross-file rules the
// schema cannot express (en/ja parity, citations, links, Hammurabi overlap).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, basename } from 'node:path';
import { parse } from 'yaml';
import {
  lawEnSchema,
  lawJaSchema,
  glossaryEnSchema,
  glossaryJaSchema,
  SECTIONS,
  type LawEn,
} from '../src/schema';
import figuresJson from '../data/figures.json' with { type: 'json' };
import exclusions from '../data/exclusions.json' with { type: 'json' };
import situations from '../data/situations.json' with { type: 'json' };
import { exclusionReason } from '../src/i18n';
import { cardKey } from './card-inputs.mjs';
import { figureKey } from './figure-key.mjs';
type Fig = { file: string | null; page?: string; author?: string; license?: string; why?: string; subject?: string; subject_ja?: string };
const figures = figuresJson as Record<string, Fig>;

const root = new URL('..', import.meta.url).pathname;
const readJson = (p: string) => (existsSync(join(root, p)) ? (JSON.parse(readFileSync(join(root, p), 'utf8')) as Record<string, string>) : {});
const ogManifest = readJson('public/og/manifest.json');
const figureManifest = readJson('public/figures/manifest.json');
const errors: string[] = [];
const fail = (where: string, msg: string) => errors.push(`${where}: ${msg}`);

function read(path: string) {
  const raw = readFileSync(path, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) throw new Error(`${path}: missing frontmatter`);
  return { data: parse(m[1]) as unknown, body: m[2] };
}

function list(dir: string) {
  const p = join(root, dir);
  return existsSync(p) ? readdirSync(p).filter((f) => f.endsWith('.md')).map((f) => basename(f, '.md')).sort() : [];
}

const BANNED = /\b(TODO|TBD|FIXME|lorem ipsum|placeholder)\b|example\.(org|com)|Name of the law|The saying itself/i;
const CITE = /\{\{([a-z0-9,\s-]+)\}\}/g;

// every {{...}} must be a comma-separated list of lowercase source ids; anything else
// would be rendered as raw text or as an empty citation
const TOKEN = /\{\{([^{}]*)\}\}/g;
const ID_LIST = /^\s*[a-z0-9-]+(\s*,\s*[a-z0-9-]+)*\s*$/;
function badTokens(body: string) {
  const bad = [...body.matchAll(TOKEN)].map((m) => m[0]).filter((t) => !ID_LIST.test(t.slice(2, -2)));
  const stray = body.replace(TOKEN, '');
  if (/\{\{|\}\}/.test(stray)) bad.push('unmatched {{ or }}');
  return bad;
}

function citations(body: string) {
  const ids = new Set<string>();
  for (const m of body.matchAll(CITE)) m[1].split(',').map((s) => s.trim()).filter(Boolean).forEach((s) => ids.add(s));
  return ids;
}

function headings(body: string) {
  return [...body.matchAll(/^(#{1,6}) (.+)$/gm)].map((m) => ({ level: m[1].length, text: m[2].trim() }));
}

const hammurabi = JSON.parse(readFileSync(join(root, 'data/hammurabi.json'), 'utf8')) as { laws: { slug: string }[] };
const hammurabiSlugs = new Set(hammurabi.laws.map((l) => l.slug));

// ---- laws ----
const enSlugs = list('content/laws/en');
const jaSlugs = list('content/laws/ja');
const allSlugs = new Set(enSlugs);

for (const s of jaSlugs) if (!allSlugs.has(s)) fail(`content/laws/ja/${s}.md`, 'no English counterpart');
if (enSlugs.length === 0) fail('content/laws/en', 'no laws found');

const laws = new Map<string, LawEn>();

for (const slug of enSlugs) {
  const enPath = `content/laws/en/${slug}.md`;
  const jaPath = `content/laws/ja/${slug}.md`;
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(enPath, 'slug must be lowercase-hyphenated');
  if (hammurabiSlugs.has(slug)) fail(enPath, `slug exists in Hammurabi (data/hammurabi.json); see docs/criteria.md`);

  const en = read(join(root, enPath));
  const parsedEn = lawEnSchema.safeParse(en.data);
  if (!parsedEn.success) {
    for (const i of parsedEn.error.issues) fail(enPath, `${i.path.join('.')}: ${i.message}`);
    continue;
  }
  const law = parsedEn.data;
  laws.set(slug, law);

  if (!existsSync(join(root, jaPath))) {
    fail(jaPath, 'missing Japanese file');
    continue;
  }
  const ja = read(join(root, jaPath));
  const parsedJa = lawJaSchema.safeParse(ja.data);
  if (!parsedJa.success) {
    for (const i of parsedJa.error.issues) fail(jaPath, `${i.path.join('.')}: ${i.message}`);
    continue;
  }

  if (Boolean(law.first.label) !== Boolean(parsedJa.data.first_label)) fail(jaPath, 'first_label must be set exactly when the English file has first.label');

  // body sections
  for (const [lang, body, path] of [['en', en.body, enPath], ['ja', ja.body, jaPath]] as const) {
    const hs = headings(body);
    const want = SECTIONS[lang];
    const got = hs.map((h) => (h.level === 2 ? h.text : `${'#'.repeat(h.level)} ${h.text}`));
    if (JSON.stringify(got) !== JSON.stringify(want)) fail(path, `sections must be exactly [${want.join(', ')}], got [${got.join(', ')}]`);
    const parts = body.split(/^## .+$/m).slice(1);
    parts.forEach((p, i) => {
      if (p.trim().length < 40) fail(path, `section "${want[i] ?? i}" is empty or too short`);
    });
    if (BANNED.test(body) || BANNED.test(JSON.stringify(lang === 'en' ? en.data : ja.data))) fail(path, 'contains placeholder text');
    for (const t of badTokens(body)) fail(path, `malformed citation ${t} (use {{source-id}} or {{id-a,id-b}})`);
    const cited = citations(body);
    const ids = new Set(law.sources.map((s) => s.id));
    for (const c of cited) if (!ids.has(c)) fail(path, `cites unknown source {{${c}}}`);
    for (const id of ids) if (!cited.has(id)) fail(path, `source "${id}" is never cited in the body`);
  }

  // sources
  const seenIds = new Set<string>();
  const seenUrls = new Set<string>();
  for (const s of law.sources) {
    if (seenIds.has(s.id)) fail(enPath, `duplicate source id "${s.id}"`);
    if (seenUrls.has(s.url)) fail(enPath, `duplicate source url ${s.url}`);
    seenIds.add(s.id);
    seenUrls.add(s.url);
    if (s.accessed > law.reviewed) fail(enPath, `source "${s.id}" accessed after reviewed date`);
  }
  if (law.evidence !== 'unverified' && !law.sources.some((s) => ['primary', 'study', 'review', 'critique'].includes(s.kind))) {
    fail(enPath, 'graded evidence needs at least one primary, study, review or critique source');
  }
  if (law.first.year === null && law.first.precision !== 'unknown') fail(enPath, 'first.year is null but precision is not "unknown"');
  if (law.first.year !== null) {
    const y = law.first.year;
    const era = y < 1950 ? 'classic' : y < 2000 ? 'late-20c' : 'contemporary';
    if (era !== law.era) fail(enPath, `era "${law.era}" does not match first.year ${y} (expected "${era}")`);
  }

  // Hammurabi links and their Japanese notes
  const hSlugs = law.hammurabi.map((h) => h.slug);
  for (const h of hSlugs) if (!hammurabiSlugs.has(h)) fail(enPath, `hammurabi slug "${h}" not in data/hammurabi.json`);
  const notes = Object.keys(parsedJa.data.hammurabi_notes);
  if (JSON.stringify([...hSlugs].sort()) !== JSON.stringify([...notes].sort())) {
    fail(jaPath, `hammurabi_notes keys [${notes.join(', ')}] must match English hammurabi slugs [${hSlugs.join(', ')}]`);
  }

  for (const l of ['en', 'ja'] as const) {
    if (!existsSync(join(root, `public/og/${l}/${slug}.png`))) fail(enPath, `missing share card public/og/${l}/${slug}.png (run npm run og -- ${slug})`);
    else if (ogManifest[`${l}/${slug}`] !== cardKey(l, en.data, l === 'en' ? en.data : ja.data, figures[slug])) {
      fail(enPath, `share card public/og/${l}/${slug}.png is out of date (run npm run og -- ${slug})`);
    }
  }
  // picture: every law needs an entry in data/figures.json; a chosen file must have been fetched
  const fig = figures[slug];
  if (!fig) fail(enPath, `no entry in data/figures.json (set file to null with a "why" if there is no free picture)`);
  else if (fig.file) {
    if (!existsSync(join(root, `public/figures/${slug}.webp`))) fail('data/figures.json', `${slug}: public/figures/${slug}.webp missing (run npm run figures)`);
    for (const k of ['page', 'author', 'license'] as const) if (!fig[k]) fail('data/figures.json', `${slug}: "${k}" is required for credit`);
    for (const k of ['subject', 'subject_ja'] as const) if (!fig[k]) fail('data/figures.json', `${slug}: "${k}" is required (it is the picture's alt text)`);
    if (figureManifest[slug] !== figureKey(fig)) fail('data/figures.json', `${slug}: public/figures/${slug}.webp was cut from a different entry (run npm run figures -- ${slug})`);
  } else if (!fig.why) fail('data/figures.json', `${slug}: file is null, so "why" must say why there is no picture`);
}

for (const k of Object.keys(figures)) if (!laws.has(k)) fail('data/figures.json', `"${k}" is not a law`);

// related links (after all laws are loaded)
for (const [slug, law] of laws) {
  const seen = new Set<string>();
  for (const r of law.related) {
    if (r.slug === slug) fail(`content/laws/en/${slug}.md`, 'relates to itself');
    if (!allSlugs.has(r.slug)) fail(`content/laws/en/${slug}.md`, `related slug "${r.slug}" does not exist`);
    if (seen.has(r.slug)) fail(`content/laws/en/${slug}.md`, `related slug "${r.slug}" listed twice`);
    seen.add(r.slug);
  }
}

// ---- glossary ----
const gEn = list('content/glossary/en');
const gJa = new Set(list('content/glossary/ja'));
for (const s of gJa) if (!gEn.includes(s)) fail(`content/glossary/ja/${s}.md`, 'no English counterpart');
for (const slug of gEn) {
  const enPath = `content/glossary/en/${slug}.md`;
  const jaPath = `content/glossary/ja/${slug}.md`;
  const en = read(join(root, enPath));
  const p = glossaryEnSchema.safeParse(en.data);
  if (!p.success) {
    for (const i of p.error.issues) fail(enPath, `${i.path.join('.')}: ${i.message}`);
    continue;
  }
  for (const l of p.data.laws) if (!allSlugs.has(l)) fail(enPath, `law "${l}" does not exist`);
  if (!gJa.has(slug)) {
    fail(jaPath, 'missing Japanese file');
    continue;
  }
  const ja = read(join(root, jaPath));
  const pj = glossaryJaSchema.safeParse(ja.data);
  if (!pj.success) for (const i of pj.error.issues) fail(jaPath, `${i.path.join('.')}: ${i.message}`);
  const ids = new Set(p.data.sources.map((s) => s.id));
  for (const [body, path] of [[en.body, enPath], [ja.body, jaPath]] as const) {
    if (body.trim().length < 80) fail(path, 'body too short');
    if (BANNED.test(body)) fail(path, 'contains placeholder text');
    for (const t of badTokens(body)) fail(path, `malformed citation ${t} (use {{source-id}} or {{id-a,id-b}})`);
    const cited = citations(body);
    for (const c of cited) if (!ids.has(c)) fail(path, `cites unknown source {{${c}}}`);
    for (const id of ids) if (!cited.has(id)) fail(path, `source "${id}" is never cited`);
  }
}

// ---- situations (home page and search) ----
for (const s of situations) {
  const where = `data/situations.json: ${s.id}`;
  if (new Set(s.laws).size !== s.laws.length) fail(where, 'a law is listed twice');
  for (const slug of s.laws) if (!existsSync(join(root, `content/laws/en/${slug}.md`))) fail(where, `unknown law "${slug}"`);
}

// ---- exclusions (About page) ----
for (const c of exclusions.candidates as { en: string; reason: string; hammurabi?: string; into?: string }[]) {
  const where = `data/exclusions.json: ${c.en}`;
  if (!(c.reason in exclusionReason)) fail(where, `unknown reason "${c.reason}" (one of ${Object.keys(exclusionReason).join(', ')})`);
  if (c.hammurabi && !hammurabiSlugs.has(c.hammurabi)) fail(where, `hammurabi slug "${c.hammurabi}" not in data/hammurabi.json`);
  if (c.into && !allSlugs.has(c.into)) fail(where, `"into" law "${c.into}" does not exist`);
  if (c.reason === 'hammurabi' && !c.hammurabi) fail(where, 'reason is hammurabi but no hammurabi slug is given');
  if (c.reason === 'merged' && !c.into) fail(where, 'reason is merged but "into" is missing');
}

if (errors.length) {
  console.error(errors.map((e) => `✗ ${e}`).join('\n'));
  console.error(`\n${errors.length} problem(s).`);
  process.exit(1);
}
console.log(`✓ ${laws.size} laws, ${gEn.length} glossary entries: all checks passed.`);
