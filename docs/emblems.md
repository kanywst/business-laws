# Emblems

Every law has an emblem: a small pictogram shown next to its saying. Together they are the "logo + phrase" card that the map, the list and each page are built from.

## Rules

- One file per law: `src/emblems/<slug>.svg`, `viewBox="0 0 48 48"`, no `width` or `height`.
- Draw with `currentColor` only. The site colours it with the law's domain colour on the domain tint, and swaps both in dark mode. For a highlight in the card colour, use `class="hi"` (fill) or `var(--card)` (stroke).
- Two colours at most: domain ink and the tint behind it. Lighter shades of the ink via `opacity` are fine.
- One idea per emblem, drawn from the law itself (a shovel, the value curve of prospect theory, the gap in the adoption curve). Never reuse an emblem or a stock icon.
- No text, except numbers that are the law's own content (the 2-6-2 of the worker ant rule).
- Flat shapes with round caps, stroke width about 2-3.5 at this size. It must read at 24 px (search results, glossary chips) and at 300 px (the law page).

## Checking

`npm run validate` fails if a law has no emblem. Look at the result on the map (`/`) in both light and dark mode before committing, and rebuild the README image with `npm run map`.
