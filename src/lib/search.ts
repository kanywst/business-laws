import type { Lang } from '../i18n';
import { domainShort, verdictLabel } from '../i18n';
import { getLaws, plain } from './laws';
import situations from '../../data/situations.json';

export async function searchIndex(lang: Lang) {
  const laws = await getLaws(lang);
  const other = await getLaws(lang === 'en' ? 'ja' : 'en');
  const otherBy = new Map(other.map((l) => [l.slug, l]));
  return laws.map((l) => {
    const o = otherBy.get(l.slug)!;
    return {
      slug: l.slug,
      title: l.text.title,
      // the other language's names too, so "anchoring" finds アンカリング on the Japanese site
      aliases: [...l.text.aliases, o.text.title, ...o.text.aliases],
      phrase: l.text.phrase,
      summary: l.text.summary,
      // the decisions this law is listed under, so "hiring" finds the halo effect
      situations: situations.filter((s) => s.laws.includes(l.slug)).map((s) => `${s.en} ${s.ja} ${s.terms}`).join(' '),
      domain: l.domain,
      domainLabel: domainShort[l.domain][lang],
      verdict: l.verdict,
      verdictLabel: verdictLabel[l.verdict][lang],
      people: [l.text.who, l.attribution.who, ...l.sources.map((s) => s.author ?? '')].join(' '),
      text: l.sections.map((s) => plain(s.html)).join(' '),
    };
  });
}
