---
title: Diminishing Returns
aliases:
  - Law of diminishing returns
  - Law of variable proportions
  - Diminishing marginal returns
phrase: "Past a certain point, every extra unit of effort gets you less."
summary: "When more of one input is added while something else stays fixed, each extra unit eventually adds less output. It holds in that form, but often only after a stretch of rising returns, and it says nothing about growing every input at once."
holds: "With something held fixed, extra input eventually adds less: munition workers' output rose in step with hours to about 49 a week, then more slowly."
fails: "It is no rule that returns fall from the first unit: advertising showed thresholds in some markets, and it does not cover scaling all inputs together."
domain: market
kind: theory
evidence: moderate
verdict: partly
era: classic
field: economics
first:
  year: 1767
  precision: exact
  label: "Turgot 1767; Ricardo, Malthus, West and Torrens 1815"
attribution:
  who: Anne Robert Jacques Turgot
  where: "Observations on a memoir by Saint-Péravy, 1767; Œuvres de Turgot, vol. II, ed. Gustave Schelle, 1914"
  status: primary
  note: "Often credited to Ricardo or Malthus. In 1815 Ricardo, Malthus, Edward West and Robert Torrens each published it within three weeks, but Turgot had stated it in 1767."
related:
  - { slug: network-effects, rel: contradicts }
  - { slug: winner-take-all, rel: contradicts }
hammurabi:
  - { slug: amdahls-law, note: "Amdahl's law is a formal case for parallel computing: the part that cannot be parallelised is the fixed input that caps speed-up. Diminishing returns is the general economic law." }
  - { slug: brooks-law, note: "Brooks's law says adding people to a late software project makes it later, an extreme case where extra input lowers output; diminishing returns only says each extra unit adds less." }
sources:
  - id: turgot-1767
    title: "Observations sur le mémoire de M. de Saint-Péravy (in Œuvres de Turgot et documents le concernant, vol. II)"
    author: Anne Robert Jacques Turgot; Gustave Schelle (ed.)
    year: 1767
    publisher: Félix Alcan (1914 edition), Internet Archive
    url: https://archive.org/details/turgot-oc-2
    accessed: 2026-12-19
    kind: primary
  - id: brue-1993
    title: "Retrospectives: The Law of Diminishing Returns"
    author: Stanley L. Brue
    year: 1993
    publisher: Journal of Economic Perspectives
    url: https://doi.org/10.1257/jep.7.3.185
    accessed: 2026-12-19
    kind: review
  - id: marshall-returns
    title: "Principles of Economics, Book IV, Chapter III: The Fertility of Land, continued. The Tendency to Diminishing Return"
    author: Alfred Marshall
    year: 1920
    publisher: Library of Economics and Liberty
    url: https://www.econlib.org/library/Marshall/marP.html?chapter_num=18
    accessed: 2026-12-19
    kind: primary
  - id: pencavel-2014
    title: "The Productivity of Working Hours"
    author: John Pencavel
    year: 2014
    publisher: IZA Discussion Paper No. 8129 (published in The Economic Journal, 2015)
    url: https://docs.iza.org/dp8129.pdf
    accessed: 2026-12-19
    kind: study
  - id: jin-2017
    title: "Bayesian Methods for Media Mix Modeling with Carryover and Shape Effects"
    author: Yuxue Jin, Yueqing Wang, Yunting Sun, David Chan, Jim Koehler
    year: 2017
    publisher: Google Inc.
    url: https://research.google/pubs/bayesian-methods-for-media-mix-modeling-with-carryover-and-shape-effects/
    accessed: 2026-12-19
    kind: study
  - id: blake-2015
    title: "Consumer Heterogeneity and Paid Search Effectiveness: A Large-Scale Field Experiment"
    author: Thomas Blake, Chris Nosko, Steven Tadelis
    year: 2015
    publisher: Econometrica
    url: https://doi.org/10.3982/ECTA12423
    accessed: 2026-12-19
    kind: study
  - id: vakratsas-2004
    title: "The Shape of Advertising Response Functions Revisited: A Model of Dynamic Probabilistic Thresholds"
    author: Demetrios Vakratsas, Fred M. Feinberg, Frank M. Bass, Gurumurthy Kalyanaram
    year: 2004
    publisher: Marketing Science
    url: https://doi.org/10.1287/mksc.1030.0035
    accessed: 2026-12-19
    kind: critique
reviewed: 2026-12-19
---

## What to do

- **When you plan overtime or a crunch:** do not expect output to keep pace with hours. In a British munitions factory in 1916, output rose in proportion to hours up to about 49 a week, then more slowly; output at 70 hours differed little from output at 56, and weeks with no day of rest produced about ten percent less at the same hours {{pencavel-2014}}. That is one factory doing manual work, so treat the numbers as a warning rather than a threshold for office work.
- **When you set an advertising budget:** decide the next amount on the marginal return (what the last unit of spend brought in), not the average return. Google's media mix model builds saturation in for this reason and reports a marginal ROAS (mROAS) beside the average one {{jin-2017}}. Where you can, switch part of the spend off in a controlled test: when eBay did this, brand-keyword ads showed no measurable short-term benefit, and spending on frequent users drove average returns on other keywords below zero {{blake-2015}}.
- **When the budget or effort is still small:** do not assume returns fall from the first unit. Turgot and Marshall both described returns that rise at first and fall only later {{turgot-1767,marshall-returns}}, and a study of advertising found threshold effects for SUVs and minivans, though not for liquid detergent {{vakratsas-2004}}. A budget spread thin across many channels may sit below the threshold in each; no study has tested this budgeting rule, but it follows that concentrating spend is the fix, not adding small increments.
- **When you can grow the fixed input too:** the law does not apply. It assumes something stays fixed and technology stays the same {{marshall-returns,brue-1993}}. This is a matter of definition, not something a study tested: adding desks, machines or a better process along with people is a question of returns to scale.

## Origin

Brue traces the law to the French physiocrat Anne Robert Jacques Turgot, writing in 1767 {{brue-1993}}. Commenting on a prize memoir by Saint-Péravy, Turgot wrote that one can never assume that double the advances give double the product, and that as spending on land rises each increase would be less and less fruitful; he compared the soil to a spring loaded with equal weights {{turgot-1767}}. In 1815, within three weeks, David Ricardo, Thomas Malthus, Edward West and Robert Torrens each published the law independently and applied it to land rent {{brue-1993}}. John Bates Clark generalised it in 1888 to any factor varied while the others and technology stay unchanged {{brue-1993}}.

## Mechanism

When one input grows and another is held fixed, each added unit has less of the fixed input to work with {{brue-1993}}. Marshall stated it for farming: more capital and labour on the same land gives in general a less than proportionate increase in produce, unless farming methods improve at the same time {{marshall-returns}}. It is a law of production, about what an extra unit of input yields. Diminishing marginal utility, about what an extra unit of a good is worth to its owner, is a different law.

## In practice

- Working hours: in the munition factory data, the fitted output peaked at about 63 hours a week {{pencavel-2014}}.
- Advertising: Google's media mix model treats the effect of spend in each channel as a curve that saturates at high spend, because a straight line “is not able to account for ad saturation and diminishing returns at high levels of spend” {{jin-2017}}.
- Paid search: at eBay, new and infrequent users responded to ads, but frequent users, who did not, accounted for most of the spending {{blake-2015}}. The extra money mostly reached people who would have bought anyway.

## Where it breaks

Returns can rise before they fall. Turgot saw this in 1767, and Brue notes it was not formalised for more than a century {{brue-1993}}; advertising thresholds appeared in two durable-goods categories {{vakratsas-2004}}. The law needs a fixed input: Brue cites Andrews's argument that firms with spare capacity can raise output by running the plant longer with the same input mix, so marginal cost need not rise {{brue-1993}}. It also says nothing about markets where value grows with size, such as network goods.

## Evidence

Brue's history of the idea finds that its main authors defined it loosely, offered weak proofs and “rarely offered empirical evidence”, and that some historical evidence points to constant marginal costs over relevant ranges {{brue-1993}}. He still judges the modern form the best explanation of rising short-run marginal cost {{brue-1993}}. Direct tests exist in specific settings, such as working hours {{pencavel-2014}}, and practitioners' models of advertising build it in {{jin-2017}}. Graded Moderate, verdict Partly true: it holds when an input is fixed and technology is unchanged, but not from the first unit and not for growth in every input.
