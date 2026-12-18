---
title: Regression to the Mean
aliases:
  - Regression toward the mean
  - Regression fallacy
  - Reversion to the mean
phrase: "What goes up must come down: an extreme result is usually followed by a more ordinary one."
summary: When a result is partly luck, an extreme one tends to be followed by one closer to the average. The statistics are certain; the trap is reading the drop as the effect of praise, a fix or a jinx. It is only partial, and real differences in skill persist.
holds: "Galton's 930 children were on average only about two thirds as far from the mean height as their parents, and fund-return persistence did not reflect skill."
fails: "Results do not all revert to the average: the worst mutual funds kept underperforming, and the pull is weak when luck plays little part."
domain: decision
kind: theory
evidence: strong
verdict: holds
era: classic
field: other
first:
  year: 1886
  precision: exact
attribution:
  who: Francis Galton
  where: "\"Regression towards Mediocrity in Hereditary Stature\", Journal of the Anthropological Institute 15, 246-263 (1886)"
  status: primary
  note: "Galton first described the effect in seed experiments presented in a lecture on 9 February 1877."
related:
  - { slug: base-rate-neglect, rel: pair }
  - { slug: hawthorne-effect, rel: similar }
  - { slug: matthew-effect, rel: contradicts }
hammurabi:
  - { slug: optimizers-curse, note: "The optimizer's curse is one consequence of regression: the option that scored best on noisy estimates will usually do worse than estimated. Regression to the mean is the general pattern behind it." }
  - { slug: survivorship-bias, note: "Survivorship bias comes from looking only at the cases that remain; regression comes from selecting cases on an extreme score. Both make luck look like skill." }
sources:
  - id: galton-1886
    title: "Regression towards Mediocrity in Hereditary Stature"
    author: Francis Galton
    year: 1886
    publisher: Journal of the Anthropological Institute of Great Britain and Ireland
    url: https://galton.org/essays/1880-1889/galton-1886-jaigi-regression-stature.pdf
    accessed: 2026-12-19
    kind: primary
  - id: kahneman-tversky-1973
    title: "On the Psychology of Prediction"
    author: Daniel Kahneman, Amos Tversky
    year: 1973
    publisher: "Psychological Review 80(4), 237-251 (read in the October 1972 Oregon Research Institute report version)"
    url: https://scholarsbank.uoregon.edu/items/098a706d-e32d-4d73-ba06-6dd92ae502a9
    accessed: 2026-12-19
    kind: primary
  - id: kahneman-2002
    title: "Daniel Kahneman - Biographical"
    author: Daniel Kahneman
    year: 2002
    publisher: The Nobel Prize
    url: https://www.nobelprize.org/prizes/economic-sciences/2002/kahneman/biographical/
    accessed: 2026-12-19
    kind: secondary
  - id: stigler-friedman
    title: "Milton Friedman and Statistics"
    author: Stephen M. Stigler
    publisher: University of Chicago (author-hosted, written about 2005)
    url: https://www.stat.uchicago.edu/~stigler/Milton_Friedman_and_Statistics.pdf
    accessed: 2026-12-19
    kind: secondary
  - id: carhart-1997
    title: "On Persistence in Mutual Fund Performance"
    author: Mark M. Carhart
    year: 1997
    publisher: The Journal of Finance
    url: https://doi.org/10.1111/j.1540-6261.1997.tb03808.x
    accessed: 2026-12-19
    kind: study
  - id: schall-smith-2000
    title: "Do Baseball Players Regress toward the Mean?"
    author: Teddy Schall, Gary Smith
    year: 2000
    publisher: The American Statistician
    url: https://doi.org/10.1080/00031305.2000.10474553
    accessed: 2026-12-19
    kind: study
  - id: morton-torgerson-2003
    title: "Effect of regression to the mean on decision making in health care"
    author: Veronica Morton, David J. Torgerson
    year: 2003
    publisher: BMJ
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC1125994/
    accessed: 2026-12-19
    kind: review
  - id: barnett-2005
    title: "Regression to the mean: what it is and how to deal with it"
    author: Adrian G. Barnett, Jolieke C. van der Pols, Annette J. Dobson
    year: 2005
    publisher: International Journal of Epidemiology
    url: https://doi.org/10.1093/ije/dyh299
    accessed: 2026-12-19
    kind: review
reviewed: 2026-12-19
---

## What to do

- **When you judge a fix by how the worst performers did afterwards (stores, teams, hospitals):** compare them with similar units that did not get the fix, ideally chosen at random. Units picked for an extreme score improve anyway, so any intervention aimed at them "will appear to be successful" {{morton-torgerson-2003}}. The effect is stronger when follow-up looks only at a subgroup chosen on its baseline score {{barnett-2005}}.
- **When you pick who needs help or who gets a bonus from one measurement:** take several measurements and use the average. Morton and Torgerson recommend serial measurements and the average change to reduce the effect {{morton-torgerson-2003}}.
- **When you forecast next year from this year's ranking (sales reps, funds, products):** pull every forecast toward the average, more so when this year and last year correlate weakly. Shrinking baseball performances toward the mean using correlations from earlier seasons improved predictions "substantially" {{schall-smith-2000}}. Fund returns showed no persistence that skill could explain, apart from the worst funds {{carhart-1997}}.
- **When you decide whether praise or criticism works:** do not judge by the very next attempt. After a peak the next try is usually worse whatever you say, and after a slump it is usually better {{kahneman-tversky-1973,kahneman-2002}}. No study has tested a feedback policy against this, but the flight-instructor case shows the trap.
- **Do not expect everything to drift back to average:** regression is partial. Galton's children of extreme parents were still above or below average {{galton-1886}}, and the worst mutual funds kept underperforming {{carhart-1997}}. Sorting firms by an early result can make them look as if they converge when they do not {{stigler-friedman}}.

## Origin

Francis Galton described "regression towards mediocrity" in 1886, using the heights of 930 adult children and their 205 pairs of parents {{galton-1886}}. He had first seen the pattern in seed experiments, presented in a lecture on 9 February 1877, where offspring seeds were "always more mediocre" than their parents {{galton-1886}}. In human stature he put the regression "as from 1 to 2/3": children of parents who were far from average were, on average, about two thirds as far from it {{galton-1886}}.

## Mechanism

Any measured result mixes a stable part (ability, quality) with a part that changes from one try to the next (luck, noise). When you pick a case because its result was extreme, it probably had unusual luck too, and that luck is unlikely to repeat. So the next result tends to be less extreme. Kahneman and Tversky noted that for two variables of equal variance, saying that one regresses on the other is the same as saying that their correlation is below one {{kahneman-tversky-1973}}. People find it hard to see because intuitive predictions copy the input instead of shrinking it. In their study, 73 of 108 psychology graduate students gave an IQ range centred on an observed 140, without allowing for regression {{kahneman-tversky-1973}}.

## In practice

- Praise and punishment: a seasoned air force flight instructor in Israel told Daniel Kahneman that cadets did worse after praise and better after he had screamed at them. Kahneman's conclusion was that "we are statistically punished for rewarding others and rewarded for punishing them" {{kahneman-2002}}. In the 1973 paper, none of the graduate students given this case mentioned regression {{kahneman-tversky-1973}}.
- Business performance: Horace Secrist's book "The Triumph of Mediocrity in Business" claimed that both good and bad firms drift toward the middle. Harold Hotelling's 1933 review showed this was regression: the same data grouped another way would show firms moving apart {{stigler-friedman}}.
- Fund rankings: in a sample free of survivor bias, common factors and expenses "almost completely explain" persistence in mutual fund returns {{carhart-1997}}.
- Health care and policy: a sudden peak in road crashes is often chance, so stricter speed enforcement brought in after it will seem to cut crashes through regression alone {{morton-torgerson-2003}}.

## Where it breaks

Regression only applies to the luck part. Where differences are stable, they persist: Carhart found that the one significant persistence left was "strong underperformance by the worst-return mutual funds" {{carhart-1997}}. It is also only partial. In Galton's data, children of very tall parents were still taller than average, just less so {{galton-1886}}. And it moves results toward the mean of the group they came from, not toward some universal average. "Everything reverts" is therefore not a forecast; how much a result regresses depends on how well one period predicts the next {{schall-smith-2000}}.

## Evidence

Regression to the mean follows from statistics whenever two measures correlate imperfectly, and it shows up in heredity, medical tests, sports and fund returns {{galton-1886,barnett-2005,schall-smith-2000,carhart-1997}}. Barnett and colleagues call it "a ubiquitous phenomenon in repeated data" {{barnett-2005}}. The open question is not whether it happens but how often people mistake it for cause and effect, and the evidence there (flight instructors, Secrist, health interventions) is also consistent {{kahneman-tversky-1973,stigler-friedman,morton-torgerson-2003}}. Graded Strong, verdict Holds up, with the caveat that it is partial and does not erase real differences.
