---
title: Matthew Effect
aliases:
  - Cumulative advantage
  - Success breeds success
  - The rich get richer
phrase: "To those who have, more will be given."
summary: "An early lead in recognition, money or ratings attracts more of the same, so small or even random head starts can grow into large gaps. Randomized experiments confirm the effect, but it has diminishing returns and can be small where quality is easy to judge."
holds: "Success handed at random on Kickstarter, Epinions and Wikipedia brought more later success, and showing download counts made hits harder to predict."
fails: "Four early boosts added little over one, the best songs rarely did poorly, and becoming an HHMI Investigator gave only a small, brief citation boost."
domain: market
kind: empirical
evidence: moderate
verdict: partly
era: late-20c
field: other
first:
  year: 1968
  precision: exact
attribution:
  who: Robert K. Merton
  where: "“The Matthew Effect in Science”, Science 159(3810), 5 January 1968"
  status: primary
  note: "Merton built the argument on Harriet Zuckerman's interviews with Nobel laureates, which he cites in the paper. The name comes from the parable of the talents in the Gospel of Matthew."
related:
  - { slug: winner-take-all, rel: mechanism }
  - { slug: social-proof, rel: mechanism }
  - { slug: network-effects, rel: similar }
  - { slug: long-tail, rel: contradicts }
  - { slug: regression-to-the-mean, rel: contradicts }
hammurabi:
  - { slug: pareto-principle, note: "The Pareto principle describes a lopsided distribution of outcomes; the Matthew effect is one process that can produce such a distribution, by feeding past success back into future success." }
sources:
  - id: merton-1968
    title: "The Matthew Effect in Science"
    author: Robert K. Merton
    year: 1968
    publisher: Science
    url: https://garfield.library.upenn.edu/merton/matthew1.pdf
    accessed: 2026-12-18
    kind: primary
  - id: salganik-2006
    title: "Experimental Study of Inequality and Unpredictability in an Artificial Cultural Market"
    author: Matthew J. Salganik, Peter Sheridan Dodds, Duncan J. Watts
    year: 2006
    publisher: Science
    url: https://www.princeton.edu/~mjs3/salganik_dodds_watts06_full.pdf
    accessed: 2026-12-18
    kind: study
  - id: vanderijt-2014
    title: "Field experiments of success-breeds-success dynamics"
    author: Arnout van de Rijt, Soong Moon Kang, Michael Restivo, Akshay Patil
    year: 2014
    publisher: Proceedings of the National Academy of Sciences
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4024896/
    accessed: 2026-12-18
    kind: study
  - id: azoulay-2014
    title: "Matthew: Effect or Fable?"
    author: Pierre Azoulay, Toby Stuart, Yanbo Wang
    year: 2014
    publisher: Management Science
    url: https://dspace.mit.edu/handle/1721.1/87604
    accessed: 2026-12-18
    kind: critique
  - id: bol-2018
    title: "The Matthew effect in science funding"
    author: Thijs Bol, Mathijs de Vaan, Arnout van de Rijt
    year: 2018
    publisher: Proceedings of the National Academy of Sciences
    url: https://doi.org/10.1073/pnas.1719557115
    accessed: 2026-12-18
    kind: study
  - id: wang-2019
    title: "Early-career setback and future career impact"
    author: Yang Wang, Benjamin F. Jones, Dashun Wang
    year: 2019
    publisher: Nature Communications 10, 4331
    url: https://doi.org/10.1038/s41467-019-12189-3
    accessed: 2026-12-19
    kind: study
reviewed: 2026-12-19
---

## What to do

- **When you launch something (a product, a fundraiser, a side project):** get one real first backer, review or customer in early, and do not spend effort stacking several early boosts at once. In field experiments one early success raised later success and four added little more: 77% of Epinions reviewers given no rating went on to get a positive one, against 90% given one and 94% given four {{vanderijt-2014}}.
- **When you narrowly lose a grant, promotion round or pitch:** apply again. Among grant applicants just below the funding line, part of the later funding gap came from losers applying less often {{bol-2018}}. In NIH data a near miss raised the chance of leaving the system for good by more than 10%, yet near-miss applicants who stayed outperformed narrow winners in the longer run {{wang-2019}}.
- **When you judge others (hiring, investing, reviewing):** score the work before you see its popularity, prizes or past funding. Hiding download counts made song outcomes less unequal and less unpredictable {{salganik-2006}}, and a prize's status boost was larger when the quality of the work was uncertain {{azoulay-2014}}. No study we found tested blind scoring in hiring for this effect.
- **When quality is easy to see, or you already have status:** do not count on more prizes or followers to carry you. The best songs rarely did poorly and the worst rarely did well {{salganik-2006}}, and becoming an HHMI Investigator gave only a small, short citation boost, larger for scientists who had been relatively low-status {{azoulay-2014}}.

## Origin

Robert K. Merton named the effect in a 1968 paper in Science {{merton-1968}}. He drew on Harriet Zuckerman's interviews with Nobel laureates, who kept noting that famous scientists get disproportionate credit while unknown scientists get little for comparable work. Merton quoted the Gospel of Matthew (“For unto every one that hath shall be given”) and defined the effect as “the accruing of greater increments of recognition” to scientists of considerable repute {{merton-1968}}.

## Mechanism

Visible success is a signal. When people cannot judge quality directly, they lean on what others have already chosen, funded or cited, so an early lead attracts more attention, which produces a bigger lead {{salganik-2006}}. The loop does not need the first lead to be deserved: in field experiments, success handed to arbitrarily chosen recipients still produced more later success than in an untreated control group {{vanderijt-2014}}.

## In practice

- Crowdfunding: small donations given to randomly chosen unfunded Kickstarter projects raised their later funding from other people compared with untreated projects {{vanderijt-2014}}.
- Ratings and petitions: the same study added “very helpful” ratings to random Epinions reviews and signatures to early-stage Change.org petitions, and awarded Wikipedia editors; in each case the treated group did better afterwards, though the petition gap at two weeks was not statistically significant {{vanderijt-2014}}.
- Music charts: in an artificial music market with 14,341 participants, showing download counts made popular songs more popular and made which songs became hits much harder to predict {{salganik-2006}}.
- Research grants: among recent PhDs applying to a €2 billion grant programme, those just above the funding line went on to win more than twice as much funding over eight years as those just below it, partly because those who lost applied less often afterwards {{bol-2018}}.

## Where it breaks

The feedback weakens quickly. Going from no early success to some had a clear effect, but going from one initial boost to four added little, which the authors describe as “decreasing marginal returns” {{vanderijt-2014}}. Quality still limits outcomes: in the music market the best songs rarely did poorly and the worst rarely did well {{salganik-2006}}. In science itself, a matched study of scientists who became HHMI Investigators found only a small, short-lived citation boost, larger when article quality was uncertain and when the scientist had been relatively low-status {{azoulay-2014}}.

## Evidence

Support comes from controlled experiments that randomize the early advantage {{salganik-2006,vanderijt-2014}}, which is stronger than the correlational data the idea started from {{merton-1968}}. But the measured effect varies a lot by setting and is sometimes small {{azoulay-2014}}, and there is no meta-analysis pooling these studies. The grade is Moderate: success does breed success, but “the rich get richer without limit” overstates it.
