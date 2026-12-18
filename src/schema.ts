// Frontmatter schema for content/laws and content/glossary.
// Used by both the Astro content collections and scripts/validate.ts,
// so the site and CI can never disagree about what a valid entry is.
import { z } from 'astro/zod';

export const DOMAINS = ['market', 'organization', 'decision', 'marketing', 'innovation', 'risk'] as const;
export const KINDS = ['empirical', 'rule-of-thumb', 'aphorism', 'theory'] as const;
export const EVIDENCE = ['strong', 'moderate', 'weak', 'unverified'] as const;
// How the popular claim fares, separate from how much evidence there is.
export const VERDICTS = ['holds', 'partly', 'overstated', 'myth', 'untested'] as const;
export const ERAS = ['classic', 'late-20c', 'contemporary'] as const;
export const FIELDS = ['economics', 'psychology', 'management', 'practitioner', 'other'] as const;
export const ATTRIBUTION_STATUS = ['primary', 'secondhand', 'misattributed', 'unverified'] as const;
export const PRECISION = ['exact', 'circa', 'decade', 'unknown'] as const;
export const RELATIONS = ['pair', 'similar', 'contradicts', 'refines', 'mechanism'] as const;
export const SOURCE_KINDS = ['primary', 'study', 'review', 'critique', 'secondary'] as const;

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
// Astro's YAML loader turns unquoted dates into Date objects; the validator's parser keeps strings.
const isoDate = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
);

export const sourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(1),
  author: z.string().optional(),
  year: z.number().int().optional(),
  publisher: z.string().optional(),
  url: z.url(),
  accessed: isoDate,
  kind: z.enum(SOURCE_KINDS),
});

// English file: every structural field lives here.
export const lawEnSchema = z.object({
  title: z.string().min(1),
  aliases: z.array(z.string()).default([]),
  phrase: z.string().min(1).max(110),
  summary: z.string().min(1).max(260),
  holds: z.string().min(1).max(160),
  fails: z.string().min(1).max(160),
  domain: z.enum(DOMAINS),
  kind: z.enum(KINDS),
  evidence: z.enum(EVIDENCE),
  verdict: z.enum(VERDICTS),
  era: z.enum(ERAS),
  field: z.enum(FIELDS),
  first: z.object({
    year: z.number().int().nullable(),
    precision: z.enum(PRECISION),
    label: z.string().optional(),
  }),
  attribution: z.object({
    who: z.string().min(1),
    where: z.string().min(1),
    status: z.enum(ATTRIBUTION_STATUS),
    note: z.string().optional(),
  }),
  related: z
    .array(z.object({ slug, rel: z.enum(RELATIONS) }))
    .default([]),
  hammurabi: z
    .array(z.object({ slug, note: z.string().min(1) }))
    .default([]),
  sources: z.array(sourceSchema).min(1),
  reviewed: isoDate,
});

// Japanese file: only the text that needs translating.
export const lawJaSchema = z.object({
  title: z.string().min(1),
  /** the title's reading in hiragana: Japanese collation would otherwise put every kanji title after the kana ones */
  yomi: z.string().regex(/^[\u3041-\u309fー・\s]+$/, 'hiragana only'),
  aliases: z.array(z.string()).default([]),
  phrase: z.string().min(1).max(80),
  summary: z.string().min(1).max(160),
  holds: z.string().min(1).max(90),
  fails: z.string().min(1).max(90),
  first_label: z.string().optional(),
  attribution: z.object({
    who: z.string().min(1),
    where: z.string().min(1),
    note: z.string().optional(),
  }),
  hammurabi_notes: z.record(z.string(), z.string()).default({}),
});

export const glossaryEnSchema = z.object({
  title: z.string().min(1),
  terms: z.array(z.string()).min(2).max(4),
  laws: z.array(slug).default([]),
  sources: z.array(sourceSchema).default([]),
});

export const glossaryJaSchema = z.object({
  title: z.string().min(1),
  terms: z.array(z.string()).min(2).max(4),
});

export const SECTIONS = {
  en: ['What to do', 'Origin', 'Mechanism', 'In practice', 'Where it breaks', 'Evidence'],
  ja: ['どうすればいいか', '由来', '仕組み', '適用例', '反例・限界', '証拠'],
} as const;

export type LawEn = z.infer<typeof lawEnSchema>;
export type LawJa = z.infer<typeof lawJaSchema>;
export type Source = z.infer<typeof sourceSchema>;
