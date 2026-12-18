---
title: Base-Rate Neglect
aliases:
  - Base-rate fallacy
  - Base-rate bias
phrase: "A vivid description beats the statistics: people forget how common the outcome is."
summary: Given a specific description or test result, people give too little weight to how common the outcome is overall. Robust in word problems, doctors included, but base rates are underweighted rather than ignored, and counts out of 1,000 cut the error.
holds: "With a description in hand, a 70/30 base rate barely moved judgments in 1973, and 95 of 100 physicians put a 7.8% cancer chance at 70-80%."
fails: "People rarely ignore base rates entirely: in a 2025 sample of 2,058, the base rate moved the answer by 16 points, and count formats raise correct answers."
domain: decision
kind: empirical
evidence: strong
verdict: partly
era: late-20c
field: psychology
first:
  year: 1973
  precision: exact
  label: "1972 report; Psychological Review 1973"
attribution:
  who: Daniel Kahneman and Amos Tversky
  where: "\"On the Psychology of Prediction\", Oregon Research Institute Research Bulletin 12(4), October 1972; Psychological Review 80(4), 1973"
  status: primary
  note: "Meehl and Rosen warned the designers and users of diagnostic tests about ignoring base rates in 1955; Maya Bar-Hillel's 1980 paper defined the \"base-rate fallacy\" as ignoring base rates in favour of case information rather than combining the two."
related:
  - { slug: regression-to-the-mean, rel: pair }
  - { slug: availability-heuristic, rel: similar }
  - { slug: planning-fallacy, rel: similar }
  - { slug: framing-effect, rel: similar }
hammurabi: []
sources:
  - id: kahneman-tversky-1973
    title: "On the Psychology of Prediction"
    author: Daniel Kahneman, Amos Tversky
    year: 1973
    publisher: "Psychological Review 80(4), 237-251 (read in the October 1972 Oregon Research Institute report version)"
    url: https://scholarsbank.uoregon.edu/items/098a706d-e32d-4d73-ba06-6dd92ae502a9
    accessed: 2026-12-19
    kind: primary
  - id: bar-hillel-1980
    title: "The base-rate fallacy in probability judgments"
    author: Maya Bar-Hillel
    year: 1980
    publisher: Acta Psychologica
    url: https://doi.org/10.1016/0001-6918(80)90046-3
    accessed: 2026-12-19
    kind: study
  - id: gigerenzer-hoffrage-1995
    title: "How to Improve Bayesian Reasoning Without Instruction: Frequency Formats"
    author: Gerd Gigerenzer, Ulrich Hoffrage
    year: 1995
    publisher: Psychological Review
    url: https://doi.org/10.1037/0033-295X.102.4.684
    accessed: 2026-12-19
    kind: study
  - id: koehler-1996
    title: "The base rate fallacy reconsidered: Descriptive, normative, and methodological challenges"
    author: Jonathan J. Koehler
    year: 1996
    publisher: Behavioral and Brain Sciences
    url: https://doi.org/10.1017/S0140525X00041157
    accessed: 2026-12-19
    kind: critique
  - id: mcdowell-jacobs-2017
    title: "Meta-analysis of the effect of natural frequencies on Bayesian reasoning"
    author: Michelle McDowell, Perke Jacobs
    year: 2017
    publisher: Psychological Bulletin
    url: https://doi.org/10.1037/bul0000126
    accessed: 2026-12-19
    kind: review
  - id: weber-2018
    title: "Why Can Only 24% Solve Bayesian Reasoning Problems in Natural Frequencies: Frequency Phobia in Spite of Probability Blindness"
    author: Patrick Weber, Karin Binder, Stefan Krauss
    year: 2018
    publisher: Frontiers in Psychology
    url: https://doi.org/10.3389/fpsyg.2018.01833
    accessed: 2026-12-19
    kind: study
  - id: kahneman-frederick
    title: "A model of heuristic judgment"
    author: Daniel Kahneman, Shane Frederick
    publisher: "Book chapter, a modified version of Kahneman & Frederick (2002) in Heuristics and Biases (Cambridge University Press); PDF on a UCLA faculty page"
    url: https://www.anderson.ucla.edu/faculty/keith.chen/misc/KahnemanFrederick_HeuristicJudgment11.pdf
    accessed: 2026-12-19
    kind: review
  - id: toubia-2025
    title: "Twin-2K-500: A dataset for building digital twins of over 2,000 people based on their answers to over 500 questions"
    author: Olivier Toubia et al.
    year: 2025
    publisher: "arXiv preprint; published as a Database Report in Marketing Science 44(6), 1446-1455, 2025"
    url: https://arxiv.org/abs/2505.17479
    accessed: 2026-12-19
    kind: study
reviewed: 2026-12-19
---

## What to do

- **When you read a test result, a screening flag or an alert:** rewrite the numbers as counts, such as "10 in 1,000 have it, 8 of those test positive, 95 of the other 990 also test positive". In the 1995 experiments, this format raised the share of correct Bayesian answers from 16% to 46% {{gigerenzer-hoffrage-1995}}. A meta-analysis put the average at 4% correct with probabilities and 24% with counts {{mcdowell-jacobs-2017,weber-2018}}.
- **When you present risk numbers to a board, a client or a patient:** give two counts out of the same total ("103 of 1,000 test positive; 8 of those 1,000 have the condition and test positive") and add a picture if you can. Counts laid out this way lifted Bayesian answers to 50% {{gigerenzer-hoffrage-1995}}, and in the meta-analysis this "short menu" layout and visual aids were among the strongest aids {{mcdowell-jacobs-2017}}.
- **When a striking profile makes one candidate, deal or start-up look like a sure thing:** write down how often cases like it succeed, and make that figure specific to the case. In experiments, people combined base rates with other evidence when the two seemed equally relevant to the case {{bar-hillel-1980}}. Kahneman and Frederick report two earlier studies, which we did not read: base rates got more weight when people were told to think as statisticians (Schwarz and colleagues, 1991), and when the base rate came after the description (Krosnick and colleagues, 1990) {{kahneman-frederick}}.
- **When you screen a whole population for something rare (fraud, misconduct, disease):** expect most flags to be false, and check each one again before you act. No study has tested this as an intervention. It follows from the arithmetic: a positive mammogram in the textbook problem means a 7.8% chance of cancer {{gigerenzer-hoffrage-1995}}, and Bar-Hillel cites Lykken's point that the same logic makes even accurate polygraphs misfire when given to all employees {{bar-hillel-1980}}.
- **Do not assume people throw base rates away entirely:** they underweight them, and use them more when the base rate seems reliable and relevant or is learned from experience {{koehler-1996,toubia-2025}}.

## Origin

Daniel Kahneman and Amos Tversky reported the effect in "On the Psychology of Prediction", issued as an Oregon Research Institute report in October 1972 and published in Psychological Review in 1973 {{kahneman-tversky-1973}}. Subjects judged whether short descriptions came from 30 engineers and 70 lawyers, or from 70 engineers and 30 lawyers. Average estimates were 50% and 55% engineer, and the authors concluded that "prior probabilities were largely ignored when individuating information was made available" {{kahneman-tversky-1973}}. Bar-Hillel cites a 1955 warning by Meehl and Rosen to the designers and users of diagnostic tests about the same mistake, and her 1980 paper defined the "base-rate fallacy" as ignoring base rates in favour of case information rather than combining the two {{bar-hillel-1980}}.

## Mechanism

Kahneman and Tversky's explanation is the representativeness heuristic: people judge how likely an outcome is by how well the case resembles it, "with little or no regard" for prior probabilities {{kahneman-tversky-1973}}. When given no description, subjects used the base rate correctly, answering 70% and 30% {{kahneman-tversky-1973}}. Bar-Hillel showed representativeness is not enough to explain it, because people also neglect the base rate in the cab problem, where the case evidence is a number too, not a description. She argued instead that people let the information that feels more specific to the case dominate {{bar-hillel-1980}}. Probabilities make the calculation hard. Counts make it simple, which is why the format matters {{gigerenzer-hoffrage-1995}}.

## In practice

- Medical testing: Gigerenzer and Hoffrage report Eddy's finding that 95 of 100 physicians estimated the chance of breast cancer after a positive mammogram at 70% to 80%, when the answer is 7.8% {{gigerenzer-hoffrage-1995}}.
- Witness and evidence: in the cab problem (85% of cabs are Blue, the witness is right 80% of the time), the correct chance that a cab called Green really was Green is 41%. Across variations given to about 350 subjects, the median and most common answers were based on the witness alone {{bar-hillel-1980}}.
- Screening employees: Bar-Hillel cites Lykken's criticism of companies that give polygraphs to whole workforces, where a rare offence means most positive readings are wrong {{bar-hillel-1980}}.

## Where it breaks

Koehler's review argues that base rates "are almost always used", that their weight depends on how the task is presented, and that people use them more when they are learned through experience, reliable or more diagnostic {{koehler-1996}}. A 2025 online survey of 2,058 US adults repeated the engineer-lawyer problem with one description and found clear sensitivity: 52% engineer when engineers were the minority and 68% when they were the majority {{toubia-2025}}. That is still short of what Bayes' rule requires, but it is not ignoring. Count formats are no cure-all either: across the studies in the meta-analysis, three quarters of participants still failed with them on average {{weber-2018}}.

## Evidence

The effect has been reproduced across decades with many problems and many groups, including physicians {{gigerenzer-hoffrage-1995,bar-hillel-1980}}. A meta-analysis of 35 articles and 226 performance estimates finds poor Bayesian performance with probabilities and better, though still low, performance with counts {{mcdowell-jacobs-2017,weber-2018}}. Graded Strong for underweighting of base rates in described problems. The verdict is Partly true because the popular version, that people ignore base rates, is too strong {{koehler-1996,toubia-2025}}.
