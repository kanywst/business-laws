---
title: Network Effects
aliases:
  - Network externalities
  - Demand-side economies of scale
phrase: "Every new user makes the product more valuable for everyone else."
summary: A product can gain value as more people use it, which is well documented in phones, software and payments. The popular corollary, that the biggest network wins and stays on top, fails where users multi-home, networks are local or extra users add little.
holds: "Klemperer cites econometric and case evidence in telecoms, operating systems, exchanges and credit cards, and Uber's IPO filing relies on it."
fails: "Uber's filing says its network effects may be overcome by smaller rivals, and Liebowitz and Margolis saw scant evidence that network size causes market failure."
domain: market
kind: theory
evidence: moderate
verdict: partly
era: classic
field: economics
first:
  year: 1908
  precision: exact
  label: "1908 (idea); 1974 (formal theory)"
attribution:
  who: Jeffrey Rohlfs
  where: "“A Theory of Interdependent Demand for a Communications Service”, Bell Journal of Economics 5(1), 1974"
  status: primary
  note: "The idea appears in AT&T's 1908 annual report under Theodore Vail, which we know only as quoted by Mueller (1993); Rohlfs (1974) gave the first formal theory. Formalised for competition between firms by Katz and Shapiro (1985) and popularised for managers by Shapiro and Varian's Information Rules (1998)."
related:
  - { slug: winner-take-all, rel: mechanism }
  - { slug: lock-in, rel: mechanism }
  - { slug: reeds-law, rel: refines }
  - { slug: matthew-effect, rel: similar }
  - { slug: diminishing-returns, rel: contradicts }
  - { slug: first-mover-advantage, rel: similar }
hammurabi:
  - { slug: metcalfes-law, note: "Metcalfe's law puts a number on it (value grows with the square of users); this entry is about the economic effect itself and whether it decides who wins a market, not the size formula." }
sources:
  - id: vail-1908
    title: "Universal service in telephone history: A reconstruction"
    author: Milton Mueller
    year: 1993
    publisher: Telecommunications Policy (Columbia Institute for Tele-Information reprint)
    url: "https://business.columbia.edu/sites/default/files-efs/imce-uploads/CITI/Working%20Papers/Working%20Papers%20U/Universal%20Service%20in%20Telephone%20History%20A%20Reconstruction.pdf"
    accessed: 2026-12-18
    kind: review
  - id: rohlfs-1974
    title: A Theory of Interdependent Demand for a Communications Service
    author: Jeffrey Rohlfs
    year: 1974
    publisher: Bell Journal of Economics
    url: https://econpapers.repec.org/RePEc:rje:bellje:v:5:y:1974:i:spring:p:16-37
    accessed: 2026-12-18
    kind: primary
  - id: katz-shapiro-1985
    title: Network Externalities, Competition, and Compatibility
    author: Michael L. Katz and Carl Shapiro
    year: 1985
    publisher: American Economic Review
    url: https://ideas.repec.org/a/aea/aecrev/v75y1985i3p424-40.html
    accessed: 2026-12-18
    kind: primary
  - id: shapiro-varian-slides
    title: "Information Rules: Networks and Positive Feedback (authors' lecture slides)"
    author: Carl Shapiro and Hal R. Varian
    publisher: inforules.com
    url: https://inforules.com/powerpt/network.pdf
    accessed: 2026-12-18
    kind: primary
  - id: klemperer-palgrave
    title: "Network Effects and Switching Costs: two short essays for the new New Palgrave"
    author: Paul Klemperer
    year: 2005
    publisher: Nuffield College, Oxford
    url: https://www.nuffield.ox.ac.uk/users/klemperer/NewPalgrave.pdf
    accessed: 2026-12-18
    kind: review
  - id: liebowitz-margolis-1994
    title: "Network Externality: An Uncommon Tragedy"
    author: S. J. Liebowitz and Stephen E. Margolis
    year: 1994
    publisher: Journal of Economic Perspectives
    url: https://ecs.utdallas.edu/~liebowit/jep.html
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
  - id: zhu-iansiti-2012
    title: Entry into platform-based markets
    author: Feng Zhu and Marco Iansiti
    year: 2012
    publisher: Strategic Management Journal 33(1), 88-106
    url: https://doi.org/10.1002/smj.941
    accessed: 2026-12-19
    kind: study
reviewed: 2026-12-19
---

## What to do

- **When you launch a product whose value depends on other users:** start where users already deal with each other (one city, one campus, one team) and make that work before spreading. Rohlfs built his model on “communities of interest” and treated starting up a new service as a problem of its own {{rohlfs-1974}}, and Uber says balancing supply and demand in each area may matter more to service quality than the network's absolute size {{uber-s1-2019}}. No controlled study has tested this launch order.
- **When you enter against a large installed base:** judge the odds by how strong the indirect network effects are and how far ahead buyers look, not by the incumbent's size alone. In Zhu and Iansiti's model, entry success depends on those two things; for Xbox against PlayStation 2 they estimate only a small quality advantage for Xbox, yet place both parameters in the region where PlayStation 2's position is unsustainable {{zhu-iansiti-2012}}. That is a model estimate for one market, not a test of an entry strategy. Being compatible with the incumbent also helps: compatibility “nullifies the competitive advantage of a large installed base” {{klemperer-palgrave}}.
- **When you hear “network effects” offered as a moat (as an investor or acquirer):** check whether users can use rivals at the same time and whether the network is local. Uber's own filing says the cost to switch is low, drivers move to the platform with the highest earnings, and its network effects “may be overcome by smaller competitors” {{uber-s1-2019}}. Liebowitz and Margolis argue that network effects as market failures, the kind that lock a market onto the wrong network, are “theoretically fragile and empirically undocumented” {{liebowitz-margolis-1994}}.
- **When you choose a network to build on or buy into:** expect others to pile onto whichever looks likely to win, not the best one. Klemperer notes adopters may all pick a low-quality product because its maker succeeded before; where you can, choose options compatible with the mainstream so you do not have to give up network benefits {{klemperer-palgrave}}. This follows from theory; we found no test of the buyer tactic.

## Origin

The idea is older than the theory: AT&T's 1908 annual report under Theodore Vail said a telephone's “value depends on the connection with other telephones - and increases with the number of connections”, a passage we know only as quoted by Mueller {{vail-1908}}. Jeffrey Rohlfs put it formally in 1974: “The utility that a subscriber derives from a communications service increases as others join the system.” He discussed the problem of starting up a new service such as video communications and also showed that such markets typically have several possible equilibria and a hard start-up problem {{rohlfs-1974}}. Katz and Shapiro (1985) carried the idea into competition between firms and their choices about compatibility {{katz-shapiro-1985}}. Shapiro and Varian then taught it to managers as positive feedback: “Strong get stronger, weak get weaker”, which “Makes a market 'tippy'” {{shapiro-varian-slides}}.

## Mechanism

Direct network effects arise when users gain from each other's adoption, as with telephones or fax machines; indirect effects arise through a linked market, as when more hardware users attract more software {{klemperer-palgrave}}. Because buyers want to join the network they expect to win, expectations become self-fulfilling and early leads compound into “tipping” {{klemperer-palgrave}}. The same force makes launch hard: Rohlfs found that such markets typically have several possible equilibria at a given price, and treated starting up a new service as a problem of its own {{rohlfs-1974}}.

## In practice

- Uber's IPO filing names the effect directly, saying success in a city “significantly depends on our ability to maintain or increase our network scale and liquidity” and warning of losing “a critical mass of Drivers, consumers, restaurants” {{uber-s1-2019}}.
- The textbook examples Shapiro and Varian give are VHS against Beta and Wintel against Apple {{shapiro-varian-slides}}.
- Klemperer lists econometric and case evidence of network effects in telecoms, broadcasting, computer hardware and software, operating systems, exchanges including eBay, and credit cards {{klemperer-palgrave}}.

## Where it breaks

- Multi-homing: when users can cheaply use two networks at once, size stops locking them in. Zhu and Iansiti's point is that “In the digital economy, scale is no guarantee of continued success” {{zhu-iansiti-2019}}, and Uber's own filing concedes its network effects “may not result in competitive advantages or may be overcome by smaller competitors” {{uber-s1-2019}}.
- Local networks: a ride-hailing network is valuable city by city, so a national lead does not carry over automatically {{uber-s1-2019}}.
- Saturation: Liebowitz and Margolis argue there is “no impediment to the coexistence of multiple networks” once extra users stop adding much value, and that network externalities as market failures are “theoretically fragile and empirically undocumented” {{liebowitz-margolis-1994}}.

## Evidence

That network effects exist is well supported: Klemperer summarises case studies and econometric work across many industries {{klemperer-palgrave}}, and firms describe them in their own filings {{uber-s1-2019}}. What is weaker is the claim as usually repeated, that the largest network wins and stays: Liebowitz and Margolis argued that network externalities as market failures are “theoretically fragile and empirically undocumented” and saw “scant evidence” that they exist {{liebowitz-margolis-1994}}, and Uber's own filing says switching costs in its markets are low and that local balance may matter more than absolute size {{uber-s1-2019}}; as Zhu and Iansiti put it, scale is no guarantee of continued success {{zhu-iansiti-2019}}. Graded Moderate: a real effect with strong support, but its strength varies a lot by market and it does not by itself decide the winner.
