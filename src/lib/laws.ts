import { getCollection } from 'astro:content';
import type { Lang } from '../i18n';
import { SECTIONS, DOMAINS, EVIDENCE, type LawEn, type Source } from '../schema';

export interface Section {
  id: string;
  title: string;
  html: string;
}

export interface Law extends LawEn {
  slug: string;
  lang: Lang;
  text: {
    title: string;
    aliases: string[];
    phrase: string;
    summary: string;
    who: string;
    where: string;
    note?: string;
    holds?: string;
    fails?: string;
  };
  hammurabiNotes: Record<string, string>;
  sections: Section[];
  /** source id -> footnote number, in order of first citation */
  citeOrder: Map<string, number>;
  orderedSources: (Source & { n: number })[];
}

export const evidenceRank: Record<(typeof EVIDENCE)[number], number> = { strong: 4, moderate: 3, weak: 2, unverified: 0 };
export const domainOrder = [...DOMAINS];

const SECTION_IDS = ['origin', 'mechanism', 'in-practice', 'where-it-breaks', 'evidence'];

function citeHtml(ids: string[], order: Map<string, number>, seen: Set<string>) {
  const links = ids
    .map((id) => {
      const n = order.get(id);
      if (!n) return '';
      // the first citation of each source gets an id so the source list can link back to it
      const anchor = seen.has(id) ? '' : ` id="ref-${id}"`;
      seen.add(id);
      return `<a href="#src-${id}"${anchor} class="cite" data-src="${id}" aria-label="source ${n}">${n}</a>`;
    })
    .join('');
  return `<sup class="cites">${links}</sup>`;
}

/** Split rendered HTML on h2s and turn {{id}} tokens into numbered citations. */
function sectionize(html: string, lang: Lang, order: Map<string, number>): Section[] {
  // assign numbers in order of first appearance across the whole body
  for (const m of html.matchAll(/\{\{([a-z0-9,\s-]+)\}\}/g)) {
    for (const id of m[1].split(',').map((s) => s.trim())) if (!order.has(id)) order.set(id, order.size + 1);
  }
  const seen = new Set<string>();
  const withCites = html.replace(/\s+(\{\{)/g, '$1').replace(/\{\{([a-z0-9,\s-]+)\}\}/g, (_, g: string) =>
    citeHtml(g.split(',').map((s) => s.trim()), order, seen),
  );
  const parts = withCites.split(/<h2[^>]*>[\s\S]*?<\/h2>/);
  const titles = SECTIONS[lang];
  return parts.slice(1).map((p, i) => ({ id: SECTION_IDS[i], title: titles[i], html: p.trim() }));
}

let cache: Record<Lang, Law[]> | null = null;

export async function getLaws(lang: Lang): Promise<Law[]> {
  if (!cache) {
    const en = await getCollection('lawsEn');
    const ja = await getCollection('lawsJa');
    const jaBySlug = new Map(ja.map((e) => [e.id, e]));
    const build = (l: Lang): Law[] =>
      en
        .map((e) => {
          const j = jaBySlug.get(e.id);
          if (!j) throw new Error(`missing ja for ${e.id}`);
          const src = l === 'en' ? e : j;
          const order = new Map<string, number>();
          const sections = sectionize(src.rendered?.html ?? '', l, order);
          const byId = new Map(e.data.sources.map((s) => [s.id, s]));
          const orderedSources = [...order.entries()]
            .filter(([id]) => byId.has(id))
            .map(([id, n]) => ({ ...byId.get(id)!, n }));
          const text =
            l === 'en'
              ? {
                  title: e.data.title,
                  aliases: e.data.aliases,
                  phrase: e.data.phrase,
                  summary: e.data.summary,
                  holds: e.data.holds,
                  fails: e.data.fails,
                  who: e.data.attribution.who,
                  where: e.data.attribution.where,
                  note: e.data.attribution.note,
                }
              : {
                  title: j.data.title,
                  aliases: j.data.aliases,
                  phrase: j.data.phrase,
                  summary: j.data.summary,
                  holds: j.data.holds,
                  fails: j.data.fails,
                  who: j.data.attribution.who,
                  where: j.data.attribution.where,
                  note: j.data.attribution.note,
                };
          const hammurabiNotes =
            l === 'en' ? Object.fromEntries(e.data.hammurabi.map((h) => [h.slug, h.note])) : j.data.hammurabi_notes;
          const first = l === 'ja' ? { ...e.data.first, label: j.data.first_label } : e.data.first;
          return { ...e.data, first, slug: e.id, lang: l, text, hammurabiNotes, sections, citeOrder: order, orderedSources };
        })
        .sort((a, b) => a.text.title.localeCompare(b.text.title, l));
    cache = { en: build('en'), ja: build('ja') };
  }
  return cache[lang];
}

export async function getLaw(lang: Lang, slug: string) {
  const all = await getLaws(lang);
  return all.find((l) => l.slug === slug);
}

/** Plain-text version of a section, for search and compare snippets. */
export function plain(html: string) {
  return html
    .replace(/<sup class="cites">[\s\S]*?<\/sup>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function yearLabel(law: LawEn, lang: Lang) {
  const f = law.first;
  if (f.label) return f.label;
  if (f.year === null) return lang === 'en' ? 'Unknown' : '不明';
  if (f.precision === 'circa') return lang === 'en' ? `c. ${f.year}` : `${f.year}年頃`;
  if (f.precision === 'decade') return lang === 'en' ? `${f.year}s` : `${f.year}年代`;
  return String(f.year);
}

export interface GlossaryEntry {
  slug: string;
  title: string;
  terms: string[];
  laws: string[];
  html: string;
  sources: (Source & { n: number })[];
}

export async function getGlossary(lang: Lang): Promise<GlossaryEntry[]> {
  const en = await getCollection('glossaryEn');
  const ja = new Map((await getCollection('glossaryJa')).map((e) => [e.id, e]));
  return en
    .map((e) => {
      const j = ja.get(e.id);
      const src = lang === 'en' || !j ? e : j;
      const order = new Map<string, number>();
      const raw = (src.rendered?.html ?? '').replace(/\s+(\{\{)/g, '$1');
      for (const m of raw.matchAll(/\{\{([a-z0-9,\s-]+)\}\}/g)) {
        for (const id of m[1].split(',').map((s) => s.trim())) if (!order.has(id)) order.set(id, order.size + 1);
      }
      const html = raw.replace(/\{\{([a-z0-9,\s-]+)\}\}/g, (_, g: string) =>
        `<sup class="cites">${g
          .split(',')
          .map((s) => s.trim())
          .map((id) => `<a href="#g-${e.id}-${id}" class="cite">${order.get(id)}</a>`)
          .join('')}</sup>`,
      );
      const byId = new Map(e.data.sources.map((s) => [s.id, s]));
      return {
        slug: e.id,
        title: lang === 'en' || !j ? e.data.title : j.data.title,
        terms: lang === 'en' || !j ? e.data.terms : j.data.terms,
        laws: e.data.laws,
        html,
        sources: [...order.entries()].filter(([id]) => byId.has(id)).map(([id, n]) => ({ ...byId.get(id)!, n })),
      };
    })
    .sort((a, b) => a.title.localeCompare(b.title, lang));
}

/** Year only, for tight spots like card corners. */
export function shortYear(law: LawEn, lang: Lang) {
  const f = law.first;
  if (f.year === null) return '—';
  if (f.precision === 'circa') return lang === 'en' ? `c. ${f.year}` : `${f.year}頃`;
  if (f.precision === 'decade') return `${f.year}s`;
  return String(f.year);
}
