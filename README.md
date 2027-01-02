<img src="public/logo.svg" alt="" width="150" align="right">

# Business Laws

Business Laws is a catalogue of the laws, rules and sayings that business writing repeats, such as "sell shovels in a gold rush", the 2-6-2 rule and crossing the chasm. Each entry says where the law came from, why it would happen, where it breaks and how good the evidence is. Every source is listed with the date it was checked.

**Site: <https://kanywst.github.io/business-laws/>** (English, with Japanese at [/ja/](https://kanywst.github.io/business-laws/ja/))

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/map-dark.svg">
  <img alt="Every law, grouped by domain, with its verdict" src="docs/map-light.svg">
</picture>

Engineering laws (Conway, Goodhart, Parkinson, Pareto and others) are in [Hammurabi](https://github.com/kanywst/hammurabi) and are not repeated here.

## Grades

Each law gets two separate grades:

- Evidence: strong, moderate, weak or untested. How much support exists.
- How true?: holds up, partly true, overstated, mostly myth or untested. Whether the version people repeat survives that evidence.

The [catalogue index](docs/content-audit.md#source-inventory) links each verdict to its evidence. The [source checks](docs/research-notes/source-review.md) and the [grade review](docs/research-notes/grade-review.md) show how the entries were reviewed.

## Correcting or adding a law

Corrections are welcome as [issues](https://github.com/kanywst/business-laws/issues) or pull requests, especially a source that has moved or a study that has since failed to replicate. [docs/criteria.md](docs/criteria.md) says what belongs here, and [docs/adding-a-law.md](docs/adding-a-law.md) has the steps, the file layout and the commands.

## Run locally

```sh
npm ci
npm run dev
npm run validate   # schema, en/ja parity, citations, Hammurabi overlap
npm run build      # the site into dist/
```

## License

Text and data under [CC BY-SA 4.0](LICENSE-CONTENT). Code under [MIT](LICENSE). Pictures keep their own licenses, credited on each law's page.
