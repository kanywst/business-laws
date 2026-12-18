// Refreshes data/hammurabi.json from kanywst/hammurabi's data/laws.yaml.
//   npm run hammurabi          rewrite the snapshot
//   npm run hammurabi:check    fail if the snapshot is stale or a law here now exists in Hammurabi
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const root = new URL('..', import.meta.url).pathname;
const check = process.argv.includes('--check');
const RAW = 'https://raw.githubusercontent.com/kanywst/hammurabi/main/data/laws.yaml';
const API = 'https://api.github.com/repos/kanywst/hammurabi/commits/main';

const [yaml, head] = await Promise.all([
  fetch(RAW).then((r) => {
    if (!r.ok) throw new Error(`${RAW}: ${r.status}`);
    return r.text();
  }),
  fetch(API, { headers: { accept: 'application/vnd.github+json' } }).then((r) => (r.ok ? r.json() : null)),
]);
const laws = parse(yaml).laws.map((l) => ({ slug: l.slug, en: l.en.title, ja: l.ja.title }));
const path = join(root, 'data/hammurabi.json');
const current = JSON.parse(readFileSync(path, 'utf8'));

const ours = readdirSync(join(root, 'content/laws/en')).map((f) => f.replace(/\.md$/, ''));
const theirs = new Set(laws.map((l) => l.slug));
const clash = ours.filter((s) => theirs.has(s));
const added = laws.filter((l) => !current.laws.some((c) => c.slug === l.slug));
const removed = current.laws.filter((c) => !theirs.has(c.slug));

if (check) {
  let bad = false;
  if (clash.length) {
    console.error(`✗ now in Hammurabi as well: ${clash.join(', ')} (see docs/criteria.md)`);
    bad = true;
  }
  if (added.length || removed.length) {
    console.error(`✗ snapshot is stale: +${added.map((l) => l.slug).join(', ') || '0'} -${removed.map((l) => l.slug).join(', ') || '0'}. Run npm run hammurabi and check the new laws against ours by meaning, not just slug.`);
    bad = true;
  }
  if (bad) process.exit(1);
  console.log(`✓ Hammurabi snapshot current (${laws.length} laws), no overlap`);
} else {
  const out = {
    source: 'https://github.com/kanywst/hammurabi/blob/main/data/laws.yaml',
    snapshot: new Date().toISOString().slice(0, 10),
    commit: head?.sha?.slice(0, 7) ?? current.commit,
    laws,
  };
  writeFileSync(path, JSON.stringify(out, null, 1) + '\n');
  console.log(`wrote data/hammurabi.json: ${laws.length} laws (+${added.length} -${removed.length})`);
  if (added.length) console.log(`new in Hammurabi: ${added.map((l) => `${l.slug} (${l.en})`).join(', ')}`);
  if (clash.length) console.log(`✗ overlap by slug: ${clash.join(', ')}`);
}
