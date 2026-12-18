---
title: Winner-Take-All Markets
aliases:
  - Winner-takes-all
  - Winner-take-most
  - Superstar economics
phrase: "In winner-take-all markets, the best player takes nearly everything."
summary: Where top quality can be copied to every buyer at little extra cost, small leads in quality turn into large leads in income and share. Rising concentration supports this, but many such markets end up with two or three large players, not one.
holds: "Sales concentration in US industries has risen since 1982, and a US court found Google's share of general search reached 89.2% by 2020."
fails: "Rosen's model assumes poor substitutes and cheap scaling; where lesser quality will do or serving more buyers costs more, its superstar logic does not apply."
domain: market
kind: theory
evidence: moderate
verdict: partly
era: late-20c
field: economics
first:
  year: 1981
  precision: exact
  label: "1981 (Rosen's superstar model); the phrase as a book title in 1995"
attribution:
  who: Sherwin Rosen; Robert H. Frank and Philip J. Cook
  where: "Rosen, “The Economics of Superstars”, American Economic Review 71(5), 1981; Frank and Cook, The Winner-Take-All Society, Free Press, 1995"
  status: primary
  note: We read Rosen's paper. For Frank and Cook we checked the publisher's description, not the full book.
related:
  - { slug: network-effects, rel: mechanism }
  - { slug: matthew-effect, rel: similar }
  - { slug: long-tail, rel: contradicts }
hammurabi:
  - { slug: pareto-principle, note: "The Pareto principle describes a skewed distribution after the fact; winner-take-all explains why some markets produce that skew (cheap replication plus small quality differences)." }
sources:
  - id: rosen-1981
    title: The Economics of Superstars
    author: Sherwin Rosen
    year: 1981
    publisher: American Economic Review
    url: https://pdodds.w3.uvm.edu/files/papers/others/1981/rosen1981a.pdf
    accessed: 2026-12-18
    kind: primary
  - id: frank-cook-1995
    title: "The Winner-Take-All Society: Why the Few at the Top Get So Much More Than the Rest of Us"
    author: Robert H. Frank and Philip J. Cook
    year: 1995
    publisher: Penguin Random House (publisher's page)
    url: https://www.penguinrandomhouse.com/books/329317/the-winner-take-all-society-by-robert-frank/
    accessed: 2026-12-18
    kind: primary
  - id: shapiro-varian-slides
    title: "Information Rules: Networks and Positive Feedback (authors' lecture slides)"
    author: Carl Shapiro and Hal R. Varian
    publisher: inforules.com
    url: https://inforules.com/powerpt/network.pdf
    accessed: 2026-12-18
    kind: primary
  - id: autor-2017
    title: The Fall of the Labor Share and the Rise of Superstar Firms
    author: David Autor, David Dorn, Lawrence F. Katz, Christina Patterson and John Van Reenen
    year: 2017
    publisher: IZA Discussion Paper 10756 (published in Quarterly Journal of Economics, 2020)
    url: https://www.iza.org/publications/dp/10756/the-fall-of-the-labor-share-and-the-rise-of-superstar-firms
    accessed: 2026-12-18
    kind: study
  - id: us-v-google-2024
    title: United States v. Google LLC, Memorandum Opinion (D.D.C., 5 August 2024)
    year: 2024
    publisher: U.S. District Court for the District of Columbia (via FindLaw)
    url: https://caselaw.findlaw.com/court/us-dis-crt-dis-col/116454429.html
    accessed: 2026-12-18
    kind: primary
  - id: cma-cloud-2025
    title: "Cloud Services Market Investigation: Summary of final decision"
    year: 2025
    publisher: UK Competition and Markets Authority
    url: https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf
    accessed: 2026-12-18
    kind: critique
  - id: rossi-hansberg-2021
    title: "Diverging Trends in National and Local Concentration"
    author: Esteban Rossi-Hansberg, Pierre-Daniel Sarte, Nicholas Trachter
    year: 2021
    publisher: NBER Macroeconomics Annual 35
    url: https://doi.org/10.1086/712317
    accessed: 2026-12-18
    kind: critique
  - id: zhu-iansiti-2019
    title: Why Some Platforms Thrive and Others Don't
    author: Feng Zhu and Marco Iansiti
    year: 2019
    publisher: Harvard Business Review
    url: https://hbr.org/2019/01/why-some-platforms-thrive-and-others-dont
    accessed: 2026-12-18
    kind: critique
  - id: uber-s1-2019
    title: Uber Technologies, Inc. Form S-1 Registration Statement
    year: 2019
    publisher: U.S. SEC
    url: https://www.sec.gov/Archives/edgar/data/1543151/000119312519103850/d647752ds1.htm
    accessed: 2026-12-18
    kind: primary
reviewed: 2026-12-18
---

## Origin

Sherwin Rosen's 1981 paper opens: “The phenomenon of Superstars, wherein relatively small numbers of people earn enormous amounts of money and dominate the activities in which they engage, seems to be increasingly important in the modern world” {{rosen-1981}}. Robert Frank and Philip Cook took the idea from performers to whole markets in 1995, defining winner-take-all markets as “markets in which small differences in performance give rise to enormous differences in reward” {{frank-cook-1995}}. In business strategy the phrase merged with network economics, where Shapiro and Varian list “Winner take all markets” as a result of positive feedback {{shapiro-varian-slides}}.

## Mechanism

Rosen names two conditions. First, “Lesser talent often is a poor substitute for greater talent”, so buyers pay more than proportionally for the best. Second, the service works like joint consumption: a performer puts in about the same effort “whether 10 or 1,000 people show up”, so a few sellers can serve the entire market {{rosen-1981}}. Software, media and online platforms meet both conditions, and network effects add a third push toward one leader {{shapiro-varian-slides}}.

## In practice

- Search: a US federal court found in 2024 that Google's share of general search queries had risen “from 80% to 89.2% by 2020” and concluded that “Google is a monopolist” {{us-v-google-2024}}.
- Whole industries: using US census data since 1982, Autor and co-authors test the prediction that “industry sales will increasingly concentrate in a small number of firms”, report support for it, and link this shift to the fall in labor's share of income {{autor-2017}}.

## Where it breaks

- Two or three winners: in UK cloud infrastructure (IaaS), AWS and Microsoft each held a 30–40% share in 2024, which is concentration but not one winner {{cma-cloud-2025}}.
- Multi-homing and local markets: Zhu and Iansiti argue that “scale is no guarantee of continued success” {{zhu-iansiti-2019}}, and Uber says its network effects “may be overcome by smaller competitors”, because balancing supply and demand in each area can matter more than the absolute size of the network {{uber-s1-2019}}.
- National versus local: in US data for 1990–2014, product-market concentration rose nationally but fell when measured in local markets, and local concentration declined where a top firm opened a plant {{rossi-hansberg-2021}}.
- Rosen's own assumptions are the limit: his model needs both poor substitutes and cheap scaling, so where lesser quality is an acceptable substitute, or serving more buyers costs more, its superstar logic does not apply {{rosen-1981}}.

## Evidence

The theory is solid and the trend it predicts shows up: sales concentration in US industries has risen and tracks the superstar-firm pattern {{autor-2017}}, and some digital markets reached near-monopoly shares {{us-v-google-2024}}. But “takes all” is usually “takes most”: large markets such as cloud settle into a few big firms {{cma-cloud-2025}}, and platform outcomes depend on multi-homing and local structure {{zhu-iansiti-2019}}. Graded Moderate, verdict Partly true: the skew is real, the single winner is not the rule.
