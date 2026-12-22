// Refresh the live index. Keep dated research notes independent of the current inventory.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';

const files = dir => readdirSync(dir).filter(f => f.endsWith('.md')).sort();
function read(lang, file) {
  const path = 'content/laws/' + lang + '/' + file;
  const [, header, body] = readFileSync(path, 'utf8').split(/^---\s*$/m);
  const sections = body.split(/^## .+$/m).slice(1).map(part => {
    const ids = [...part.matchAll(/{{([^}]+)}}/g)].flatMap(m => m[1].split(',').map(id => id.trim()));
    return [...new Set(ids)].sort();
  });
  return { ...parse(header), path, sections };
}
const entries = files('content/laws/en').map(file => ({ en: read('en', file), ja: read('ja', file) }));
const sources = entries.flatMap(({ en }) => en.sources);
const counts = key => Object.entries(Object.groupBy(entries, ({ en }) => en[key]))
  .sort(([a], [b]) => a.localeCompare(b)).map(([name, items]) => name + ' ' + items.length).join(', ');
const differences = [];
let sectionCount = 0;
const rows = entries.map(({ en, ja }) => {
  for (let i = 0; i < Math.max(en.sections.length, ja.sections.length); i++) {
    sectionCount++;
    if (en.sections[i]?.join() !== ja.sections[i]?.join()) differences.push(en.path + ' §' + (i + 1));
  }
  const link = d => '[' + d.title.replaceAll('|', '&#124;') + '](../' + d.path + ')';
  const totals = ['primary', 'study', 'review', 'critique', 'secondary']
    .map(type => en.sources.filter(s => s.kind === type).length).join(' / ');
  const evidence = en.sources.filter(s => en.sections[5]?.includes(s.id))
    .map(s => '[' + s.id + '](<' + s.url + '>)').join(', ');
  return '| ' + [link(en) + ' · ' + link(ja), en.domain, en.evidence + ' / ' + en.verdict, totals, evidence].join(' | ') + ' |';
});

const path = 'docs/content-audit.md';
const marker = '## Source inventory';
const intro = readFileSync(path, 'utf8').split(marker)[0];
const index = [
  marker, '',
  '**' + entries.length + ' laws and ' + files('content/glossary/en').length + ' glossary comparisons** in English and Japanese.', '',
  ...['domain', 'field', 'evidence', 'verdict'].map(key => '- **' + key + '** — ' + counts(key)), '',
  'The laws cite ' + sources.length + ' records with ' + new Set(sources.map(s => s.url)).size + ' distinct URL strings. Different URLs may point to the same work.', '',
  'Citation sets differ in ' + differences.length + ' of ' + sectionCount + ' paired sections. Matching citations still require editorial review of facts, units and wording.', '',
  ...differences.map(d => '- ' + d),
  'Source counts follow the order **primary / study / review / critique / secondary**. The last column links the references in the English Evidence section. Each article has its full bibliography.', '',
  '| Entry | Domain | Evidence / verdict | Sources by type | Cited in Evidence |',
  '| --- | --- | --- | --- | --- |', ...rows, '',
].join('\n');
writeFileSync(path, intro + index);
