# Business Laws

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/map-dark.svg">
  <img alt="Map of every law, grouped by domain, with its evidence strength" src="docs/map-light.svg">
</picture>

Sell shovels in a gold rush. The 2-6-2 rule. Cross the chasm. Business writing is full of laws like these, and they get quoted the same way whether they come from a replicated experiment or from nowhere at all.

This is a catalogue of them, each set beside where it came from, why it would happen, where it breaks and how good the evidence is. Every claim has a source with the date it was checked.

**Site: <https://kanywst.github.io/business-laws/>** (English, with Japanese at [/ja/](https://kanywst.github.io/business-laws/ja/))

Engineering laws (Conway, Goodhart, Parkinson, Pareto and the rest) are in the sister project [Hammurabi](https://github.com/kanywst/hammurabi) and are not repeated here.

## How each law is graded

Two separate questions:

- **Evidence**: strong, moderate, weak, or untested. How much support exists at all.
- **How true?**: holds up, partly true, overstated, mostly myth, or untested. Whether the version people repeat survives that evidence.

Anchoring has strong evidence and holds up. The jam study is a real experiment, but "more choice means fewer sales" has a meta-analytic average near zero, so it is graded weak and overstated.

Each law is also classified by domain (markets, organizations, decisions, marketing, innovation, risk), kind (empirical finding, rule of thumb, saying, theory), era and field of origin. The full definitions are in [docs/adding-a-law.md](docs/adding-a-law.md).

## Layout

```text
content/laws/en/<slug>.md    structured fields, sources and the English text
content/laws/ja/<slug>.md    Japanese text
content/glossary/            terms that get mixed up
data/figures.json            the picture for each law and its credit
data/hammurabi.json          Hammurabi's slugs, to keep the two from overlapping
data/exclusions.json         candidates we turned down, and why
src/                         the Astro site, which only renders content/
```

## Adding or correcting a law

Read [docs/criteria.md](docs/criteria.md) for what belongs here and [docs/adding-a-law.md](docs/adding-a-law.md) for the steps. Start from the files in [templates/](templates/). Corrections are welcome as issues or pull requests, especially a source that has moved or a study that has since failed to replicate.

```sh
npm ci
npm run validate   # schema, en/ja parity, citations, Hammurabi overlap
npm run map        # redraw the image above
npm run figures    # fetch pictures listed in data/figures.json
npm run og         # render share cards
npm run build      # fonts, the site into dist/, then the Japanese heading font cut to the characters used
npm run e2e        # browser checks against a running preview (npx astro preview --port 4322)
npm run dev        # Japanese headings use the system Mincho here; their subset exists only after a build
```

## License

Text and data under [CC BY-SA 4.0](LICENSE-CONTENT). Code under [MIT](LICENSE).
