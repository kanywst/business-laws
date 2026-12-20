---
title: Antifragility
aliases:
  - Antifragile
phrase: "Some things don't just survive shocks, they get stronger from them."
summary: Some systems gain from volatility, not just survive it, so firms should be built to benefit from stress. The convexity idea is precise, but firm-level evidence is case studies, one self-report survey and simulations; the edge can vanish in fast change.
holds: "The convexity definition is mathematically sound, and a Risk Analysis review called the focus on variation and improvement a useful addition."
fails: "Firm-level support is case studies of six Italian SMEs, a self-report survey of 181 start-ups and simulations, where the advantage can vanish in fast change."
domain: risk
kind: theory
evidence: weak
verdict: partly
era: contemporary
field: other
first:
  year: 2012
  precision: exact
attribution:
  who: Nassim Nicholas Taleb
  where: "Antifragile: Things That Gain from Disorder (Random House, 2012)"
  status: primary
  note: "Formalised with Raphael Douady as positive sensitivity to volatility in a paper first posted in 2012 and published in Quantitative Finance in 2013."
related:
  - { slug: black-swan, rel: pair }
hammurabi:
  - { slug: chaos-engineering, note: "Chaos engineering injects failures on purpose to make a software system more robust; antifragility is the broader claim that a system can come out better than before the stress." }
sources:
  - id: taleb-2012
    title: Antifragile
    author: Nassim Nicholas Taleb
    year: 2012
    publisher: Random House
    url: https://www.penguinrandomhouse.com/books/176227/antifragile-by-nassim-nicholas-taleb/
    accessed: 2026-12-18
    kind: primary
  - id: taleb-douady-2013
    title: "Mathematical definition, mapping, and detection of (anti)fragility"
    author: Nassim N. Taleb, Raphael Douady
    year: 2013
    publisher: Quantitative Finance 13(11), 1677-1689
    url: https://arxiv.org/abs/1208.1189
    accessed: 2026-12-18
    kind: primary
  - id: aven-2015
    title: The Concept of Antifragility and its Implications for the Practice of Risk Analysis
    author: Terje Aven
    year: 2015
    publisher: Risk Analysis 35(3), 476-483
    url: https://doi.org/10.1111/risa.12279
    accessed: 2026-12-18
    kind: review
  - id: corvello-2022
    title: "Thrive during a crisis: the role of digital technologies in fostering antifragility in small and medium-sized enterprises"
    author: Vincenzo Corvello, Saverino Verteramo, Isabella Nocella, Salvatore Ammirato
    year: 2022
    publisher: Journal of Ambient Intelligence and Humanized Computing 14(11), 14681-14693
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC8938723/
    accessed: 2026-12-18
    kind: study
  - id: corvello-2023
    title: "Betting on the future: how to build antifragility in innovative start-up companies"
    author: Vincenzo Corvello, Alberto Michele Felicetti, Ciro Troise, Mario Tani
    year: 2023
    publisher: Review of Managerial Science 18(4), 1101-1127
    url: https://doi.org/10.1007/s11846-023-00636-x
    accessed: 2026-12-18
    kind: study
  - id: grossler-2020
    title: A managerial operationalization of antifragility and its consequences in supply chains
    author: Andreas Größler
    year: 2020
    publisher: Systems Research and Behavioral Science 37(6), 896-905
    url: https://doi.org/10.1002/sres.2759
    accessed: 2026-12-18
    kind: critique
  - id: fahlenbrach-2021
    title: "How Valuable Is Financial Flexibility when Revenue Stops? Evidence from the COVID-19 Crisis"
    author: Rüdiger Fahlenbrach, Kevin Rageth, René M. Stulz
    year: 2021
    publisher: Review of Financial Studies 34(11), 5474-5521
    url: https://doi.org/10.1093/rfs/hhaa134
    accessed: 2026-12-19
    kind: study
  - id: koning-2022
    title: "Experimentation and Start-up Performance: Evidence from A/B Testing"
    author: Rembrand Koning, Sharique Hasan, Aaron Chatterji
    year: 2022
    publisher: Management Science 68(9), 6434-6453
    url: https://doi.org/10.1287/mnsc.2021.4209
    accessed: 2026-12-19
    kind: study
  - id: seery-2010
    title: "Whatever does not kill us: cumulative lifetime adversity, vulnerability, and resilience"
    author: Mark D. Seery, E. Alison Holman, Roxane Cohen Silver
    year: 2010
    publisher: Journal of Personality and Social Psychology 99(6), 1025-1041
    url: https://pubmed.ncbi.nlm.nih.gov/20939649/
    accessed: 2026-12-19
    kind: study
reviewed: 2026-12-19
---

## What to do

- **Before you call a plan, product or career move antifragile:** check that a large swing would help you more than an equal swing the other way would hurt. That curvature is the formal definition; "we recovered" or "we learned from it" does not meet it {{taleb-douady-2013}}.
- **When a shock could stop your revenue or income:** build a cash buffer first. In the COVID-19 crash, firms with high financial flexibility saw stock price drops 26% (9.7 percentage points) smaller than low-flexibility firms in the same industry, and the gap persisted in the rebound {{fahlenbrach-2021}}. Slack financial resources were also one of three antecedents in the Italian SME cases {{corvello-2022}}. Both are studies of firms, and what the buffer buys is robustness: neither shows firms gaining from the shock.
- **When you can test ideas cheaply:** run many small experiments, each with a small, known cost. Start-ups that adopted A/B testing improved performance by 30% to 100% after a year of use, launched more products and dropped bad ideas faster {{koning-2022}}. That study did not measure antifragility; it shows capped-downside bets paying off in one setting.
- **In your own life, do not seek out hardship to get stronger:** in a multiyear national sample, people with some lifetime adversity reported better mental health and well-being than both people with none and people with a lot {{seery-2010}}. The data are observational, and no study has tested whether adding adversity on purpose helps.
- **Do not reorganize a firm around "antifragility" as a programme:** in Größler's supply chain simulations the advantage can disappear in highly dynamic situations, and the firm-level evidence is six case studies and one self-report survey {{grossler-2020,corvello-2022,corvello-2023}}.

## Origin

Nassim Nicholas Taleb introduced the word in Antifragile (2012), which the publisher describes with the line “The antifragile is beyond the resilient or robust” {{taleb-2012}}. A paper with Raphael Douady, first posted in August 2012, gave it a mathematical form: fragility and antifragility are negative or positive sensitivity to volatility and dispersion {{taleb-douady-2013}}.

## Mechanism

The core is convexity. If a system's payoff curves upward with respect to some stress, more variation raises its average outcome; if it curves downward, variation hurts, even when the average stress stays the same {{taleb-douady-2013}}. Applied to organizations, the claim is that some variation, uncertainty and risk are needed to improve and perform well later, so suppressing all variation is not the goal {{aven-2015}}.

## In practice

- A multiple case study of six Italian SMEs during the COVID-19 crisis found three antecedents of antifragility: slack financial resources, strategic agility and ties to research institutions, and argued that digital technologies favour its development {{corvello-2022}}.
- A survey of 181 Italian innovative start-ups linked self-reported antifragility to a mix of tangible and intangible resources and absorptive capacity {{corvello-2023}}.
- Größler modelled antifragility in a supply chain as recovering from a shock to a higher performance level than before, and used system dynamics simulation to see what that does to supply chain behaviour {{grossler-2020}}.

## Where it breaks

Suppose a steady week earns 100. Equally likely quiet and busy weeks earn 60 and 140 at the same average demand. Expected earnings are still 100. If the busy week earns 160 instead, the average rises to 110. This example shows why surviving the quiet week alone tells us too little about the payoff from variability {{taleb-douady-2013}}.

In Größler's simulations, antifragility can lose its unambiguous advantage in highly dynamic situations, so “build for antifragility” is not a safe default {{grossler-2020}}. The firm-level studies are small and mostly qualitative; the SME study itself notes that research on antifragility is still limited {{corvello-2022}}. Used loosely to mean “resilient” or “learns from mistakes”, the word loses the convexity test that the formal definition rests on {{taleb-douady-2013}}.

## Evidence

The mathematical definition is sound as a definition and comes with a heuristic for detecting fragility {{taleb-douady-2013}}. A review in Risk Analysis judged the concept a useful addition to risk analysis because of its focus on variation and improvement, but it is a conceptual analysis, not a test {{aven-2015}}. Business evidence is case studies {{corvello-2022}}, a cross-sectional survey {{corvello-2023}} and simulation {{grossler-2020}}. Graded Weak.
