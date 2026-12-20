// Collect the public landing pages once per URL. A match is a reading lead, never a grade.
import { readdirSync, readFileSync, appendFileSync } from 'node:fs';
import { parse } from 'yaml';

const refs = new Map();
for (const group of ['laws', 'glossary']) {
  const dir = 'content/' + group + '/en/';
  for (const file of readdirSync(dir).sort()) {
    const [, header] = readFileSync(dir + file, 'utf8').split('---');
    for (const { url, title, id } of parse(header).sources ?? []) {
      if (!refs.has(url)) refs.set(url, []);
      refs.get(url).push({ file: dir + file, id, title });
    }
  }
}

const words = str => str.toLowerCase().normalize('NFKD').match(/[a-z0-9]{4,}/g) ?? [];
const queue = [...refs.keys()];
const results = [];
async function collect() {
  while (queue.length) {
    const url = queue.shift();
    let status = 'unavailable', page = '';
    try {
      const response = await fetch(url, {
        headers: { 'User-Agent': 'BusinessLaws/1.0 (+https://github.com/kanywst/business-laws)' },
        signal: AbortSignal.timeout(18000),
      });
      status = String(response.status);
      if (response.ok && /html|text\/plain/i.test(response.headers.get('content-type') ?? '')) {
        const decoder = new TextDecoder();
        for await (const chunk of response.body) {
          page += decoder.decode(chunk, { stream: true });
          if (page.length > 1000000) break;
        }
      } else await response.body?.cancel();
    } catch (error) {
      status = error.cause?.code ?? error.name;
    }
    const tokens = new Set(words(page));
    for (const ref of refs.get(url)) {
      const title = words(ref.title);
      const hits = title.filter(w => tokens.has(w)).length;
      const result = !/^2\d\d$/.test(status) ? 'retry' :
        !page || !title.length ? 'manual' : hits / title.length < 0.7 ? 'inspect' : 'candidate';
      results.push({ ...ref, url, status, result });
    }
  }
}
await Promise.all(Array.from({ length: 6 }, collect));
results.sort((a, b) => a.file.localeCompare(b.file) || a.id.localeCompare(b.id));
const summary = ['## Source review', '', refs.size + ' URLs across ' + results.length + ' references.', ''];
for (const state of ['retry', 'inspect', 'manual', 'candidate']) {
  const rows = results.filter(r => r.result === state);
  summary.push('- ' + state + ' — ' + rows.length);
}
summary.push('', 'Retry failed requests. Inspect low title overlap. Manual includes PDFs. A candidate shares title words and still needs a reader.', '');
for (const r of results.filter(r => r.result !== 'candidate')) {
  summary.push('- ' + r.result + ' ' + r.status + ' — ' + r.file + ' (' + r.id + ')');
}
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary.join('\n') + '\n');
console.log(JSON.stringify(results, null, 2));
