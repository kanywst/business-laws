# Adding or updating a law

Every law is two Markdown files with the same name:

- `content/laws/en/<slug>.md` holds all structured fields (classification, dates, sources) and the English text.
- `content/laws/ja/<slug>.md` holds the Japanese text only: title, its reading (`yomi`, hiragana, used for name order), aliases, phrase, summary, the first-seen label, attribution wording, notes on Hammurabi links, and the body.

Start from `templates/law.en.md` and `templates/law.ja.md`. Check `docs/criteria.md` first: if the law is in Hammurabi or is engineering-specific, it does not go here.

## Layout

```text
content/laws/en/<slug>.md    structured fields, sources and the English text
content/laws/ja/<slug>.md    Japanese text
content/glossary/            terms that get mixed up
data/figures.json            the picture for each law and its credit
data/hammurabi.json          Hammurabi's slugs, to keep the two from overlapping
data/situations.json         decisions on the home page, and the laws to read for each
data/exclusions.json         candidates we turned down, and why
src/                         the Astro site, which only renders content/
```

## Steps

1. Pick a slug: lowercase English, hyphenated, never changed after publishing (it is the permalink).
2. Find the earliest documented appearance and read it yourself. If you only find people repeating it, say so: `attribution.status: secondhand` or `unverified`, and write "Unverified" / 「未確認」 rather than guessing.
3. Find the strongest evidence for and against it: original studies, meta-analyses, failed replications, critiques.
4. Write the six body sections in both languages. Both files must have the same six `##` headings in the same order (`What to do, Origin, Mechanism, In practice, Where it breaks, Evidence` / `どうすればいいか, 由来, 仕組み, 適用例, 反例・限界, 証拠`).
5. Choose the picture (see [Pictures](#pictures)), add it to `data/figures.json` and run `npm run figures`.
6. Run `npm run catalogue` to refresh the source index, then `npm run og` (share cards), `npm run validate`, `npm run map` (the README image) and `npm run build`. Commit the regenerated `docs/map-*.svg`, `public/og/` and `public/figures/` files with the entry, manifests included. CI fails if any of them is missing or was made from older inputs: `public/og/manifest.json` and `public/figures/manifest.json` record what each card and picture was made from, and `npm run validate` compares them with the current entry.

## Commands

```sh
npm ci
npm run validate   # schema, en/ja parity, citations, Hammurabi overlap
npm run catalogue  # refresh the evidence index and bilingual citation comparison
npm run map        # redraw the map in the README
npm run figures    # fetch pictures listed in data/figures.json
npm run og         # render share cards
npm run icons      # favicon and home-screen icons from public/logo.svg
npm run build      # the site into dist/
npm run e2e        # browser checks against a running preview (npx astro preview --port 4322)
npm run dev
```

## Fields

| Field | Meaning |
| --- | --- |
| `phrase` | The saying in the form people actually repeat it. Shown beside the picture. Keep it short. |
| `summary` | What it claims and how far that holds, in one or two sentences. Not a restatement of the phrase. |
| `holds` / `fails` | One sentence each: the part of the popular claim the evidence supports, and the part it does not (or, for `untested`, what nobody has tested). Only restate what the body already cites. |
| `domain` | `market` (market and competition), `organization` (organizations and people), `decision` (decisions and cognitive bias), `marketing` (marketing and consumer behaviour), `innovation`, `risk` (risk and uncertainty). |
| `kind` | `empirical` (a pattern found in data or experiments), `rule-of-thumb` (practitioner experience, no systematic test), `aphorism` (a saying or metaphor), `theory` (a formal model or framework). |
| `evidence` | How much evidence there is. See the grading below. |
| `verdict` | Whether the claim as people repeat it survives that evidence: `holds` (holds up), `partly` (true in some settings or a narrower form), `overstated` (something real, but the popular version claims too much), `myth` (not supported, or the story behind it is wrong), `untested`. |
| `era` | Of the first documented appearance: `classic` (before 1950), `late-20c` (1950-1999), `contemporary` (2000 on). |
| `field` | Where it comes from: `economics`, `psychology`, `management`, `practitioner` (sayings from business people), `other`. |
| `first` | Year of the first documented appearance, and how precise that is. `null` + `unknown` when not found. `label` is optional free text shown instead of the bare year; when you set it, set `first_label` in the Japanese file too. |
| `attribution` | Who, where, and `status`: `primary` (we read the original), `secondhand` (only reported by others), `misattributed` (commonly credited to the wrong person), `unverified`. |
| `related` | Other laws in this repo. `pair` (two sides of one coin), `similar`, `contradicts`, `refines` (a sharper version), `mechanism` (explains why the other happens). |
| `hammurabi` | Laws in [Hammurabi](https://kanywst.github.io/hammurabi/) worth reading alongside, with a note on how they differ. Slugs are checked against `data/hammurabi.json`. |
| `sources` | Every claim in the body is backed by one of these. Cite in the text with `{{id}}` (several: `{{a,b}}`); ids are lowercase letters, digits and hyphens, and the validator rejects any other `{{...}}`. `accessed` is the date you opened the page. |

## Evidence grading

| Grade | Use when |
| --- | --- |
| `strong` | Replicated experiments or field studies, ideally a meta-analysis, and the effect survives large preregistered replications. |
| `moderate` | Real empirical support, but contested size, mixed replications, or support only in some settings. |
| `weak` | Case studies, anecdotes, a single small study, or studies that failed to replicate. |
| `unverified` | A saying with no empirical test we could find. Not a judgement that it is false. |

Grade the claim as people use it, not the narrowest version. The jam study is a real experiment, but the general claim "more choice lowers sales" has a meta-analytic mean effect near zero, so it is `weak`, and its verdict is `overstated`. Evidence and verdict are separate: anchoring is `strong` and `holds`; mere exposure is `strong` but only `partly`, because the effect turns down after many exposures.

## Writing rules

- No claim without a source. If you could not check something, write that it is unverified.
- Quote only words you actually saw on the cited page.
- Prefer the original paper or book page; for paywalled papers, the publisher's abstract page with DOI is fine.
- Say plainly when a popular story is wrong (a misattributed quote, a study that did not replicate).
- Keep each section short: two to five sentences, or a short list.

## What to do

The first section is for the reader who has to act: negotiate, hire, price, decide, or notice when someone is using the law on them. Write it last, from the evidence the other sections cite.

- Three to five bullets. Each opens with the situation in bold (`**When you make the first offer:**` / `**先に金額を出すとき：**`) and says what to do or not do.
- Every bullet cites a study that tested that action or that directly shows the effect it relies on. When nobody has tested the action, say so in the bullet ("untested, but follows from…" / 「試した研究はないが…」).
- Cover both sides where they exist: using the law, and defending against it.
- Where the law breaks, say what not to bother with, so the reader does not act on the popular version.
- No advice that would fit any law ("be aware of the bias", "think critically"). Knowing about a bias rarely removes it; if the only remedy is awareness, find the study that says whether it works.
- Japanese is written for Japanese readers, not translated word by word. Same facts, same sources, same headings. Use the display labels for grades in prose (「弱い」「言い過ぎ」), never the field values (`weak`, `overstated`).

## Pictures

For a quantitative comparison, an original chart may replace a photo. Use `kind: chart` with two short labels, values, suffix and a common axis maximum in `chart`. Link the source in `page` and describe both values in both languages. Mark hypothetical calculations explicitly. Run `npm run figures` to render the chart locally.

Each law with a photograph has one small picture beside its title: a portrait of the person who coined or popularised it, a company logo when the law is about a company, or a scene from the original case. It must be on Wikimedia Commons under a free licence (public domain, CC0, CC BY, CC BY-SA). No invented icons.

Add an entry to `data/figures.json`:

```json
"sell-shovels": {
  "kind": "scene",
  "subject": "Gold miners in California, 1850s",
  "subject_ja": "1850 年代カリフォルニアの金鉱掘り",
  "file": "File:Example.jpg",
  "page": "https://commons.wikimedia.org/wiki/File:Example.jpg",
  "author": "Unknown photographer",
  "license": "Public domain",
  "license_url": "https://creativecommons.org/publicdomain/mark/1.0/",
  "focus": "top"
}
```

`kind` is `portrait`, `scene` or `logo`. `focus: top` keeps faces in the crop. `crop: [x, y, w, h]` (fractions of the original) cuts a small subject out first; `fit: "contain"` keeps a diagram whole on white. When nothing free fits, set `file` to `null` and say why in `why`; the page then shows the title's first letter. `npm run figures` downloads the picture and crops it to a 320 px square in `public/figures/`. Photos are shown in greyscale; logos as published. Credits appear on the law page and in the About page.
