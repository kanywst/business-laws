import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { lawEnSchema, lawJaSchema, glossaryEnSchema, glossaryJaSchema } from './schema';

const lawsEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/laws/en' }),
  schema: lawEnSchema,
});
const lawsJa = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/laws/ja' }),
  schema: lawJaSchema,
});
const glossaryEn = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/glossary/en' }),
  schema: glossaryEnSchema,
});
const glossaryJa = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/glossary/ja' }),
  schema: glossaryJaSchema,
});

export const collections = { lawsEn, lawsJa, glossaryEn, glossaryJa };
