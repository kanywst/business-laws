# What goes in, what stays out

## In scope

Laws, principles and sayings about business, organizations, markets, decisions and how people behave in them, that are repeated often enough to shape what people do. A law qualifies if we can say where it came from (or show that nobody knows) and find at least one source that tests, supports or criticises it.

## Out of scope

- **Anything already in [Hammurabi](https://kanywst.github.io/hammurabi/).** Hammurabi collects engineering laws (software, systems, security, development process), but it also holds several that business people quote: Pareto, Goodhart, Parkinson, Peter, Conway, Brooks, Dunning-Kruger, sunk cost, Lindy, Metcalfe and others. Those stay there. When a law here is close to one in Hammurabi, the entry links to it under `hammurabi:` and says how they differ. `npm run validate` refuses a slug that exists in `data/hammurabi.json`.
- **Engineering-specific laws** even if Hammurabi does not have them (Wadler, Zawinski, Atwood, Greenspun, SOLID principles).
- **Design and perception rules** with no business claim (Gestalt principles).
- **Medical effects** (placebo, nocebo), unless the entry is about a business use and has business evidence.
- **Plain quotations** with no claim about how things work.

The full list of candidates we turned down, with the reason for each, is in [exclusions.md](exclusions.md).

## Re-reading a Hammurabi law in a business context

Allowed only when the business version makes a different claim that has its own sources (for example, a business-specific evidence base). The entry must say in its first section that it is a re-reading, link the Hammurabi entry, and use a different slug. None of the current entries do this.

## Keeping the snapshot current

`data/hammurabi.json` is a list of Hammurabi slugs taken from its `data/laws.yaml`. Refresh it before adding laws (see the refresh skill), and check whether any law here has since been added to Hammurabi. If so, remove it here or rewrite it as a re-reading.
