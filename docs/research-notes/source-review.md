# Reference retrieval, 22 December 2026

[Download the reference log](source-snapshot.tsv) for the 60 laws and 16 glossary comparisons present at commit 34a101d. The 552 bibliography rows used 513 distinct URLs. Counts here include repeated references.

| HTTP response | Rows | Interpretation |
| --- | ---: | --- |
| 200 | 363 | Server returned a page or file |
| 202 or 203 | 34 | Inspect the response before relying on it |
| 403 or 429 | 152 | Automated access refused or rate limited |
| Timed out | 3 | Followed up below |

The weekly workflow runs `node scripts/review-sources.mjs` and lists items needing attention in its job summary. The command emits JSON locally. A candidate has at least 70% of the English title tokens of four or more letters or digits somewhere in the HTML or text, including metadata. Inspect means lower overlap. Manual includes PDFs and titles without comparable tokens. Retry means a request failed. Neither a title match nor a successful request confirms the article's claims.

A separate Crossref lookup supplied metadata for 243 of the rows, including 101 with abstracts. The final column records what was returned. A blank means no metadata was joined. A title missing a subtitle can appear to disagree with the catalogue. The [17 grade reviews](grade-review.md) describe the substantive comparisons made separately.

The three timeouts were Frontiers DOI redirects. The entries now link to [Weber and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC6194348/), [Ericsson and Harwell](https://pubmed.ncbi.nlm.nih.gov/31708836/) and [Hambrick and colleagues](https://pmc.ncbi.nlm.nih.gov/articles/PMC7461852/). The snapshot preserves the original URLs for tracing the failures. No article was marked reviewed solely because a request succeeded.
