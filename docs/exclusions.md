# Excluded candidates

The list of laws we considered and did not add lives in [`data/exclusions.json`](../data/exclusions.json), so the site and this repository cannot drift apart. It is shown on the site's About page, grouped by reason.

| `reason` | Meaning |
| --- | --- |
| `hammurabi` | Already in [Hammurabi](https://kanywst.github.io/hammurabi/). `hammurabi` holds its slug, and the About page links to it. |
| `engineering` | Engineering-specific (software design principles and programming laws). |
| `out-of-scope` | Not a business claim (perception, medicine). `note` says why. |
| `merged` | Covered inside another entry. `into` holds that entry's slug. |
| `deferred` | In scope, but left for a later round to keep the first set small and well sourced. |
| `no-source` | We could not trace any origin or evidence. `note` records what we looked at. |

When you add a law that was `deferred`, delete it from the file. When Hammurabi adds a law that is here, move ours to `hammurabi` and remove our entry (see [criteria.md](criteria.md)).

Research notes for borderline cases are in [research-notes/](research-notes/).
