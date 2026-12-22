---
title: Diversification
phrase: Spread your bets and the risk goes away.
summary: Combining exposures can reduce variability when they move differently. Common shocks remain and co-movement can change in falling markets.
holds: The variance of a mix depends on how its components move together.
fails: Adding another identical exposure leaves the variability of an equally weighted average unchanged.
domain: risk
field: economics
kind: theory
verdict: partly
evidence: moderate
era: late-20c
first:
  year: 1952
  precision: exact
attribution:
  who: Harry Markowitz
  where: Portfolio Selection
  status: primary
related:
  - slug: black-swan
    rel: similar
sources:
  - id: origin
    title: Portfolio Selection
    author: Harry Markowitz
    year: 1952
    url: https://finance.martinsewell.com/capm/Markowitz1952.pdf
    accessed: 2026-12-22
    kind: primary
  - id: study
    title: Extreme Correlation of International Equity Markets
    author: François Longin and Bruno Solnik
    year: 2001
    url: https://solnik.people.ust.hk/Articles/A6-JoFLongin.pdf
    accessed: 2026-12-22
    kind: study
reviewed: 2026-12-22
---

## What to do

- **When reviewing a risk report,** look for weights and covariances alongside the holding count {{origin}}.
- **When comparing periods,** separate large declines from large advances. The international evidence differs by direction {{study}}.
- **When presenting a model,** state which correlations were assumed. The calculation depends on them {{origin}}.

## Origin

Markowitz’s 1952 paper formalised portfolio choice in terms of expected return and variance. It made the relationships among holdings explicit {{origin}}.

## Mechanism

Consider two equal positions, each with variance 100. The variance of their average is half of 100 plus half their covariance. Shared movements therefore survive averaging {{origin}}.

## In practice

At zero correlation the example gives variance 50. At perfect positive correlation it gives 100. In the first case standard deviation falls from 10 to about 7.1. Halving variance does not halve standard deviation {{origin}}.

## Where it breaks

Large absolute movements include rallies and crashes. Pooling them can obscure differences between those events, while selecting only volatile observations can itself distort ordinary correlation estimates {{study}}.

## Evidence

Longin and Solnik studied extremes in international equity markets and found higher correlations in bear markets but no corresponding increase in bull markets. The arithmetic is exact for the assumed inputs. The uncertainty lies in whether those inputs describe the next shock {{origin,study}}.
