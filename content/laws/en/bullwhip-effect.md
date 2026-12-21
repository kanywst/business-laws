---
title: The bullwhip effect
phrase: Orders swing more wildly the further upstream you go.
summary: A shop can sell a steady stream of goods yet send erratic orders to a supplier. Wholesale data show amplification more consistently than retail data.
holds: Batching purchases and adjusting stock forecasts can amplify changes in sales.
fails: Most manufacturing industries in one US study showed no such amplification at industry level.
domain: risk
field: management
kind: empirical
verdict: partly
evidence: moderate
era: late-20c
first:
  year: 1997
  precision: exact
attribution:
  who: Hau Lee, V. Padmanabhan, Seungjin Whang
  where: "Information Distortion in a Supply Chain: The Bullwhip Effect"
  status: primary
related:
  - slug: sell-shovels
    rel: similar
sources:
  - id: origin
    title: "Information Distortion in a Supply Chain: The Bullwhip Effect"
    author: Hau Lee, V. Padmanabhan, Seungjin Whang
    year: 1997
    url: https://pubsonline.informs.org/doi/10.1287/mnsc.43.4.546
    accessed: 2026-12-21
    kind: primary
  - id: study
    title: In Search of the Bullwhip Effect
    author: Gérard Cachon, Taylor Randall, Glen Schmidt
    year: 2007
    url: https://www.gerard-cachon.com/_files/ugd/f47233_0b4b0d37893048229973700f9224bca6.pdf
    accessed: 2026-12-21
    kind: study
  - id: case
    title: Supply chain management interview, Pampers example
    author: MIT
    url: https://web.mit.edu/dslevi/www/psd.pdf#page=3
    accessed: 2026-12-21
    kind: secondary
reviewed: 2026-12-21
---

## What to do

- **When orders spike,** compare point-of-sale units and orders for the same weeks. A promotion may have shifted the purchase date {{origin}}.
- **Before expanding capacity,** check the customer's order calendar for batch days. This diagnostic follows from the model {{origin}}.
- **When comparing sites,** use the same time window. A monthly total can hide a weekly ordering cycle {{origin,study}}.

## Origin

Procter & Gamble used the term for a problem in the Pampers supply chain. Lee and colleagues formalised four mechanisms in 1997. The date marks that analysis, not the first time a manager noticed the pattern {{case,origin}}.

## Mechanism

A retailer revises its forecast after a busy week and orders extra units to rebuild stock. A supplier forecasting from orders sees both changes together. Discounts, batch sizes and inflated requests during rationing can also distort the signal {{origin}}.

## In practice

Imagine a store selling 50 packs each week and ordering 100 every second week. Weekly sales have a range of zero. Orders range from zero to 100. Both total 100 over the fortnight. The supplier sees a surge without a single extra customer {{origin}}.

## Where it breaks

Cachon and colleagues detected amplification in wholesale, generally little in retail and none in most manufacturing industries. An industry total can still hide firms whose orders peak in different weeks {{study}}.

## Evidence

The model identifies ways an order can depart from consumption. The industry comparison tests how widespread the pattern is. Together they support checking for amplification at each handoff before treating it as a property of the whole chain {{origin,study}}.
