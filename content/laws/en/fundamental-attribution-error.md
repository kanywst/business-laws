---
title: The Fundamental Attribution Error
aliases:
  - Correspondence bias
  - Overattribution effect
phrase: "We blame other people's character and our own circumstances."
summary: "Observers infer traits from behaviour the situation largely explains. Solid in lab experiments and costly in hiring and leadership judgements, but weaker in East Asian samples when constraints are salient; the self-versus-others gap is near zero on average."
holds: "People read assigned essays as the writer's views, favoured applicants with leniently graded high marks, and blamed leaders for failures caused by group size."
fails: "A meta-analysis of 173 studies found no general actor-observer gap (d = -0.016 to 0.095), and about 95% of the evidence on the error comes from lab experiments."
domain: decision
kind: empirical
evidence: moderate
verdict: partly
era: late-20c
field: psychology
first:
  year: 1977
  precision: exact
  label: "Term 1977; Jones and Harris experiment 1967"
attribution:
  who: Lee Ross
  where: "\"The intuitive psychologist and his shortcomings: Distortions in the attribution process\", Advances in Experimental Social Psychology 10, 173-220"
  status: secondhand
  note: "We could not open Ross's 1977 chapter; the term and its definition are taken from Ross, Amabile and Steinmetz (1977) and Malle (2006), which cite it. The underlying finding is Jones and Harris (1967), described here from Gilbert and Malone (1995)."
related:
  - { slug: halo-effect, rel: similar }
  - { slug: self-serving-bias, rel: similar }
  - { slug: hindsight-bias, rel: similar }
hammurabi:
  - { slug: hanlons-razor, note: "Hanlon's razor swaps one personal explanation (malice) for another (stupidity); the fundamental attribution error warns that the situation may explain the behaviour better than either." }
  - { slug: blameless-postmortem, note: "Blameless postmortems are a practice that looks for system causes after an incident; the fundamental attribution error is the bias that makes blaming the person feel natural." }
sources:
  - id: ross-amabile-steinmetz-1977
    title: "Social roles, social control, and biases in social-perception processes"
    author: Lee D. Ross, Teresa M. Amabile, Julia L. Steinmetz
    year: 1977
    publisher: Journal of Personality and Social Psychology
    url: https://gwern.net/doc/psychology/1977-ross.pdf
    accessed: 2026-12-19
    kind: primary
  - id: gilbert-malone-1995
    title: "The correspondence bias"
    author: Daniel T. Gilbert, Patrick S. Malone
    year: 1995
    publisher: Psychological Bulletin
    url: https://dtg.sites.fas.harvard.edu/Gilbert%20&%20Malone%20(CORRESPONDENCE%20BIAS).pdf
    accessed: 2026-12-19
    kind: review
  - id: malle-2006
    title: "The actor-observer asymmetry in attribution: A (surprising) meta-analysis"
    author: Bertram F. Malle
    year: 2006
    publisher: Psychological Bulletin
    url: "https://research.clps.brown.edu/SocCogSci/Publications/Pubs/Malle_(2006)_ActObs_meta.pdf"
    accessed: 2026-12-19
    kind: critique
  - id: choi-1999
    title: "Causal attribution across cultures: Variation and universality"
    author: Incheol Choi, Richard E. Nisbett, Ara Norenzayan
    year: 1999
    publisher: Psychological Bulletin
    url: https://doi.org/10.1037/0033-2909.125.1.47
    accessed: 2026-12-19
    kind: review
  - id: morris-peng-1994
    title: "Culture and cause: American and Chinese attributions for social and physical events"
    author: Michael W. Morris, Kaiping Peng
    year: 1994
    publisher: Journal of Personality and Social Psychology
    url: https://doi.org/10.1037/0022-3514.67.6.949
    accessed: 2026-12-19
    kind: study
  - id: tetlock-1985
    title: "Accountability: A Social Check on the Fundamental Attribution Error"
    author: Philip E. Tetlock
    year: 1985
    publisher: Social Psychology Quarterly
    url: https://doi.org/10.2307/3033683
    accessed: 2026-12-19
    kind: study
  - id: moore-2010
    title: "Correspondence Bias in Performance Evaluation: Why Grade Inflation Works"
    author: Don A. Moore, Samuel A. Swift, Zachariah S. Sharek, Francesca Gino
    year: 2010
    publisher: Personality and Social Psychology Bulletin
    url: https://doi.org/10.1177/0146167210371316
    accessed: 2026-12-19
    kind: study
  - id: weber-2001
    title: "The Illusion of Leadership: Misattribution of Cause in Coordination Games"
    author: Roberto A. Weber, Colin F. Camerer, Yuval Rottenstreich, Marc Knez
    year: 2001
    publisher: Organization Science
    url: https://doi.org/10.1287/orsc.12.5.582.10090
    accessed: 2026-12-19
    kind: study
  - id: kristal-santos-2021
    title: "G.I. Joe Phenomena: Understanding the Limits of Metacognitive Awareness on Debiasing"
    author: Ariella S. Kristal, Laurie R. Santos
    year: 2021
    publisher: Harvard Business School Working Paper 21-084
    url: https://www.hbs.edu/ris/Publication%20Files/21-084_436ebba8-c832-4922-bb6e-49d000a77df3.pdf
    accessed: 2026-12-19
    kind: review
reviewed: 2026-12-19
---

## What to do

- **When you compare candidates' track records:** compare each result with others who worked under the same conditions (same school, same territory, same market) before reading it as ability. In three experiments, people choosing applicants favoured those whose high grades came from lenient grading {{moore-2010}}. No study we found tested this particular fix; it targets the error those experiments measured.
- **When you will have to judge people:** decide before you see the evidence that you will explain your judgement to someone. People who expected to justify their impressions before reading an essay took the writer's situation into account; those told only afterwards did not {{tetlock-1985}}.
- **When a team fails and the leader gets the blame:** check structural causes such as team size, resources and targets before replacing the leader. In coordination experiments, large groups failed for structural reasons, yet participants blamed the randomly chosen leaders and voted to replace them more often, at a small cost to themselves {{weber-2001}}.
- **When someone shines in a role that lets them set the questions** (interviewer, presenter, boss): discount the impression. Quiz-game questioners who wrote their own questions were rated far more knowledgeable than contestants, by the contestants and by onlookers; only the questioners themselves did not show the bias {{ross-amabile-steinmetz-1977}}.
- **Do not rely on the self-versus-others version:** across 173 studies, people did not explain their own behaviour more situationally than observers did; even for failures and other negative events the gap was small {{malle-2006}}. Kristal and Santos's review concludes that merely knowing about the error does not seem enough to stop it, though it cites no direct test of that {{kristal-santos-2021}}.

## Origin

The finding came first. In 1967 Edward Jones and Victor Harris showed students essays for or against Fidel Castro; even when told the writer had been assigned the side by a debate coach, readers inferred matching attitudes, though more weakly than for freely chosen essays {{gilbert-malone-1995}}. Lee Ross named it in 1977: in a paper the same year, he and colleagues called it “a more fundamental attribution error”, the tendency “to underestimate the role of situational determinants” {{ross-amabile-steinmetz-1977}}. Gilbert and Malone's term “correspondence bias” is often used for the same thing {{gilbert-malone-1995}}.

## Mechanism

Gilbert and Malone describe four routes: people do not see the situational pressure, expect less of it than there is, read the behaviour itself in a biased way, or correct too little for the situation after a quick trait inference {{gilbert-malone-1995}}. Attention matters: when people knew in advance they would be accountable, they encoded the situational information and the effect disappeared {{tetlock-1985}}.

## In practice

- Hiring and admissions: high marks produced by lenient grading were mistaken for high ability in selection decisions {{moore-2010}}.
- Leadership: the “illusion of leadership” experiments showed leaders credited for small groups' success and blamed for large groups' failure caused by group size {{weber-2001}}.
- Interviews and meetings: the person who controls the questions looks more knowledgeable; on a 100-point scale of general knowledge “compared to the average Stanford student”, observers rated the questioner at 82 and the contestant at 49 {{ross-amabile-steinmetz-1977}}.
- News: English-language newspapers explained the same crimes more in terms of the person, Chinese-language papers more in terms of the situation {{morris-peng-1994}}.

## Where it breaks

The popular version, that we explain others by character and ourselves by circumstance, failed a meta-analysis of 173 studies: average effects ranged from d = -0.016 to 0.095, with a small asymmetry only for negative events (d = 0.24, or 0.11 after adjusting for possibly missing studies) and a reverse one for positive events {{malle-2006}}. Malle stresses that this actor-observer claim is about explaining behaviour and is distinct from the fundamental attribution error, which is about inferring traits from behaviour, so its failure does not show that the error is absent {{malle-2006}}. Malle also notes that about 95% of the data on the error itself come from tightly controlled lab experiments {{malle-2006}}. Culture moderates it: East Asians are more likely to avoid it when situational constraints are salient, though dispositional thinking is found across cultures {{choi-1999,morris-peng-1994}}.

## Evidence

The attitude-attribution result was replicated many times in the decade after 1967 {{gilbert-malone-1995}}, and applied experiments show it in selection and leadership judgements {{moore-2010,weber-2001}}. But the field evidence is thin, East Asian samples show it less when constraints are salient, and the widely taught actor-observer form does not hold {{malle-2006,choi-1999}}. This grade is for the observer half of the saying; the self-versus-others half fails. Graded Moderate, verdict Partly true: people do over-read behaviour as character when situational pressure is easy to miss, but not as a universal rule.
