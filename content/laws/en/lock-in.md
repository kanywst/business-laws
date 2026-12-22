---
title: Lock-in
aliases:
  - Switching costs
  - Vendor lock-in
  - Path dependence
phrase: "Once customers are locked in, they stay even when something better comes along."
summary: Switching costs and early adoption keep buyers with suppliers or standards they would not pick today. Switching costs are well documented (under 1% of UK cloud customers switch a year); the QWERTY tale of a market stuck on an inferior standard is disputed.
holds: "Switching costs keep customers in place, and the UK competition authority found egress fees reduce cloud customers' ability to switch or multi-cloud."
fails: "Dvorak's edge over QWERTY rests on scant and suspect evidence, and a packaged-goods calibration found switching costs left prices up to 18% lower."
domain: market
kind: theory
evidence: moderate
verdict: partly
era: late-20c
field: economics
first:
  year: 1985
  precision: exact
  label: "1985 (David on QWERTY); Arthur's lock-in model circulated from 1983 and was published in 1989; Klemperer on switching costs 1987"
attribution:
  who: Paul A. David; W. Brian Arthur; Paul Klemperer
  where: "David, \"Clio and the Economics of QWERTY\", American Economic Review 75(2), 1985; Arthur, \"Competing Technologies, Increasing Returns, and Lock-In by Historical Events\", Economic Journal 99, 1989; Klemperer, \"Markets with Consumer Switching Costs\", Quarterly Journal of Economics, 1987"
  status: primary
  note: For David we confirmed the citation only; the QWERTY argument is described from Liebowitz and Margolis's critique and Klemperer's survey.
related:
  - { slug: network-effects, rel: mechanism }
  - { slug: winner-take-all, rel: similar }
  - { slug: default-effect, rel: similar }
  - { slug: first-mover-advantage, rel: similar }
  - { slug: commoditization, rel: contradicts }
hammurabi:
  - { slug: hyrums-law, note: "Hyrum's law is lock-in inside software: users come to depend on every observable behaviour of an API, so it cannot change. This entry is about customers and markets being unable to switch suppliers or standards." }
sources:
  - id: david-1985
    title: Clio and the Economics of QWERTY
    author: Paul A. David
    year: 1985
    publisher: American Economic Review
    url: https://ideas.repec.org/a/aea/aecrev/v75y1985i2p332-37.html
    accessed: 2026-12-18
    kind: primary
  - id: arthur-1989
    title: Competing Technologies, Increasing Returns, and Lock-In by Historical Events
    author: W. Brian Arthur
    year: 1989
    publisher: Economic Journal
    url: https://econpapers.repec.org/RePEc:ecj:econjl:v:99:y:1989:i:394:p:116-31
    accessed: 2026-12-18
    kind: primary
  - id: arthur-1983
    title: "On Competing Technologies and Historical Small Events: The Dynamics of Choice under Increasing Returns"
    author: W. Brian Arthur
    year: 1983
    publisher: IIASA Working Paper WP-83-090
    url: https://sites.santafe.edu/~wbarthur/Papers/Arthur%20IIASA%201983%20paper.pdf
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
  - id: liebowitz-margolis-1990
    title: The Fable of the Keys
    author: S. J. Liebowitz and Stephen E. Margolis
    year: 1990
    publisher: Journal of Law and Economics
    url: https://ecs.utdallas.edu/~liebowit/keys1.html
    accessed: 2026-12-18
    kind: critique
  - id: dube-2009
    title: Do Switching Costs Make Markets Less Competitive?
    author: Jean-Pierre Dubé, Günter J. Hitsch and Peter E. Rossi
    year: 2009
    publisher: Journal of Marketing Research
    url: https://www.jp-dube.com/research/papers/43038368.pdf
    accessed: 2026-12-18
    kind: critique
  - id: cma-cloud-2025
    title: "Cloud Services Market Investigation: Summary of final decision"
    year: 2025
    publisher: UK Competition and Markets Authority
    url: https://assets.publishing.service.gov.uk/media/688b20e6ff8c05468cb7b120/summary_of_final_decision.pdf
    accessed: 2026-12-18
    kind: primary
  - id: eu-data-act
    title: Data Act explained
    publisher: European Commission
    url: https://digital-strategy.ec.europa.eu/en/factpages/data-act-explained
    accessed: 2026-12-18
    kind: primary
  - id: cma-loyalty-2018
    title: CMA tackles loyalty penalty charges
    year: 2018
    publisher: UK Competition and Markets Authority
    url: https://www.gov.uk/government/news/cma-tackles-loyalty-penalty-charges
    accessed: 2026-12-19
    kind: primary
reviewed: 2026-12-19
---

## What to do

- **When you sign a cloud or software contract:** price the exit before you commit. The UK competition authority found that egress fees reduce customers' ability to switch, and that differing features and interfaces, and staff skills that do not transfer, hold customers back too {{cma-cloud-2025}}. Ask for renewal prices and data-export terms in writing: Klemperer notes that unless future prices are specified up front, a locked-in buyer faces the seller's market power after the sale {{klemperer-palgrave}}. No study has tested these contract terms as a remedy. In the EU, switching charges, egress included, end on 12 January 2027 {{eu-data-act}}.
- **When your own mobile, broadband, home insurance, mortgage or savings deal renews:** compare it with the new-customer price, then switch or haggle. The UK competition authority put the “loyalty penalty” in those five markets at around £4 billion a year, through stealth price rises, exit fees, hard cancellation and auto-renewal {{cma-loyalty-2018}}.
- **When you plan to raise prices on customers you have locked in:** do not assume it pays. Limited lab evidence says switching costs raise profits, but a firm that harvests a large locked-in base opens a “price umbrella” for entrants {{klemperer-palgrave}}, and a packaged-goods calibration found the fight for new customers left prices up to 18% lower with switching costs than without {{dube-2009}}.
- **When you enter a market whose customers are locked in:** go after new customers, not the incumbent's base. In Klemperer's survey, switching costs hamper entry that must win rivals' customers, while an incumbent's high price to its locked-in buyers “facilitates entry that focuses purely on new customers” {{klemperer-palgrave}}. This is theory; we found no test of the entry tactic.
- **When someone says a market is stuck on an inferior standard:** ask for head-to-head evidence that the alternative is better. The showcase case, Dvorak over QWERTY, rests on evidence “both scant and suspect” {{liebowitz-margolis-1990}}.

## Origin

Two lines of work meet here. Paul David's 1985 paper “Clio and the Economics of QWERTY” told the story of a keyboard layout that stayed standard after its reasons had gone {{david-1985}}, and W. Brian Arthur's 1989 model showed that an economy “can become locked-in, by 'random' historical events, to a technological path that is not necessarily efficient” {{arthur-1989}}; the model had circulated since a 1983 working paper in which market shares “become locked-in” {{arthur-1983}}. Separately, Paul Klemperer's work from 1987 on switching costs explained lock-in between a buyer and a seller; his survey describes how “Large switching costs lock in a buyer once he makes an initial purchase” {{klemperer-palgrave}}.

## Mechanism

Switching costs arise “when transactions, learning, or pecuniary costs are incurred by a user who changes suppliers”, including for refills, repairs and other follow-on purchases {{klemperer-palgrave}}. That gives sellers power after the sale, so they compete hard up front with penetration pricing and introductory offers; Klemperer calls the pattern “bargain” then “rip-off” pricing {{klemperer-palgrave}}. At the level of whole technologies, each adoption makes the next more likely when a technology improves with use, so early chance events can decide the outcome {{arthur-1989}}.

## In practice

- Cloud: the UK competition authority found that “less than 1% of customers switch provider each year” and that egress fees for moving data out “reduce the ability and incentives for customers to switch or multi-cloud” {{cma-cloud-2025}}.
- Regulation now targets it directly: under the EU Data Act, providers may charge only cost-based switching fees during a transition period, and from 12 January 2027 the Act will “entirely remove switching charges, including charges for data egress” {{eu-data-act}}.
- Klemperer's everyday examples are bank accounts, learning a new software package, and frequent-flyer programmes that build switching costs through non-linear pricing {{klemperer-palgrave}}.

## Where it breaks

- The famous example may be false. Liebowitz and Margolis found that the claim that Dvorak beats QWERTY “is supported only by evidence that is both scant and suspect”, and called the case one that “will not withstand rigorous examination of the historical record” {{liebowitz-margolis-1990}}.
- Lock-in does not always mean higher prices. Calibrating a model on packaged-goods data, Dubé, Hitsch and Rossi found prices “as much as 18% lower with than without switching costs”, because firms fight to win customers {{dube-2009}}.
- Klemperer notes that in the simplest models early “bargain” prices fully compensate buyers for later “rip-off” prices, though he adds that things “do not usually work so well”; on profits there “is little convincing empirical evidence”, and the limited laboratory evidence suggests switching costs raise them {{klemperer-palgrave}}.

## Evidence

That switching costs exist and keep customers in place is well documented, most plainly in the cloud market data {{cma-cloud-2025}}. Theory mostly predicts that they raise profits and lower welfare, but direct evidence is thin: limited lab studies point to higher profits, while one careful calibration points the other way {{klemperer-palgrave,dube-2009}}. The stronger claim, that markets get stuck on inferior technologies by accident, has Arthur's model behind it {{arthur-1989}} but its showcase example is contested {{liebowitz-margolis-1990}}. Graded Moderate, verdict Partly true.
