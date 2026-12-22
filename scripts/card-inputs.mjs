// Fingerprints of everything a generated picture depends on, so the validator
// can tell when a share card or a fetched figure no longer matches its inputs.
// npm run og / npm run figures write them; npm run validate compares them.
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { domainLabel, verdictLabel, evidenceLabel } from '../src/i18n.ts';
import { figureKey } from './figure-key.mjs';

const root = new URL('..', import.meta.url).pathname;
const hash = (v) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 16);
// the card's look: a change to the generator or the logo makes every card stale
const ogScript = () => readFileSync(`${root}scripts/og.mjs`, 'utf8') + readFileSync(`${root}public/logo.svg`, 'utf8');

/** What public/og/<lang>/<slug>.png shows. */
export const cardKey = (lang, en, tx, fig) =>
  hash([
    ogScript(),
    tx.title,
    tx.phrase,
    en.domain,
    en.verdict,
    en.evidence,
    domainLabel[en.domain][lang],
    verdictLabel[en.verdict][lang],
    evidenceLabel[en.evidence][lang],
    figureKey(fig),
  ]);

/** What public/og/<lang>/site.png shows: the verdict tally. */
export const siteKey = (lang, verdicts) =>
  hash([ogScript(), lang, [...verdicts].sort(), ...Object.keys(verdictLabel).map((v) => verdictLabel[v][lang])]);
