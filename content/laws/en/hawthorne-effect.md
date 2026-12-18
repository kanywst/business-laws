---
title: The Hawthorne Effect
aliases:
  - Observer effect (in organizations)
phrase: "People work harder when they know they are being watched."
summary: "Named after Western Electric's Hawthorne Works studies of 1924–1933. The famous lighting result turned out to be fiction when the data were found, and a systematic review finds observation effects do exist but with unknown size and conditions."
holds: "Being watched changes behaviour in some settings: hand hygiene at hospital dispensers in view of auditors ran about 2.5 times the rate at those out of sight."
fails: "Watching can cut output too: at a Chinese phone factory a little privacy raised performance, and the recovered lighting data showed no such pattern."
domain: organization
kind: empirical
evidence: moderate
verdict: overstated
era: late-20c
field: management
first:
  year: 1953
  precision: exact
  label: "Studies 1924–1933; term first used in print 1953"
attribution:
  who: "John R. P. French (term); Western Electric with Elton Mayo, F. J. Roethlisberger and W. J. Dickson (studies)"
  where: "French, \"Experiments in field settings\", in Festinger & Katz (eds.), Research Methods in the Behavioral Sciences, 1953; studies reported in Management and the Worker, 1939"
  status: secondhand
  note: "We did not open French's 1953 chapter; its role as first use comes from a 2014 systematic review."
related:
  - { slug: pygmalion-effect, rel: similar }
  - { slug: regression-to-the-mean, rel: similar }
hammurabi:
  - { slug: goodharts-law, note: "Goodhart's law is about a measure losing meaning once it becomes a target; the Hawthorne effect is about behaviour changing simply because people know they are measured." }
  - { slug: twymans-law, note: "Twyman's law warns that surprising data is usually wrong; the original Hawthorne lighting story is a case in point." }
sources:
  - id: roethlisberger-dickson-1939
    title: "Management and the Worker"
    author: F. J. Roethlisberger, William J. Dickson
    year: 1939
    publisher: Harvard University Press
    url: https://archive.org/details/managementworker00roet
    accessed: 2026-12-18
    kind: primary
  - id: hbs-illumination
    title: "Illumination Studies and Relay Assembly Test Room"
    publisher: Baker Library, Harvard Business School
    url: https://www.library.hbs.edu/hc/hawthorne/03.html
    accessed: 2026-12-18
    kind: secondary
  - id: hbs-effect
    title: "The \"Hawthorne Effect\""
    publisher: Baker Library, Harvard Business School
    url: https://www.library.hbs.edu/hc/hawthorne/09.html
    accessed: 2026-12-18
    kind: secondary
  - id: levitt-list-2011
    title: "Was There Really a Hawthorne Effect at the Hawthorne Plant? An Analysis of the Original Illumination Experiments"
    author: Steven D. Levitt, John A. List
    year: 2011
    publisher: American Economic Journal - Applied Economics
    url: https://www.aeaweb.org/articles?id=10.1257/app.3.1.224
    accessed: 2026-12-18
    kind: critique
  - id: mccambridge-2014
    title: "Systematic review of the Hawthorne effect: New concepts are needed to study research participation effects"
    author: Jim McCambridge, John Witton, Diana R. Elbourne
    year: 2014
    publisher: Journal of Clinical Epidemiology
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC3969247/
    accessed: 2026-12-18
    kind: review
  - id: srigley-2014
    title: "Quantification of the Hawthorne effect in hand hygiene compliance monitoring using an electronic monitoring system: a retrospective cohort study"
    author: Jocelyn A. Srigley, Colin D. Furness, G. Ross Baker, Michael Gardam
    year: 2014
    publisher: BMJ Quality & Safety
    url: https://doi.org/10.1136/bmjqs-2014-003080
    accessed: 2026-12-18
    kind: study
  - id: bernstein-2012
    title: "The Transparency Paradox: A Role for Privacy in Organizational Learning and Operational Control"
    author: Ethan S. Bernstein
    year: 2012
    publisher: Administrative Science Quarterly
    url: https://doi.org/10.1177/0001839212453028
    accessed: 2026-12-18
    kind: study
  - id: pierce-2015
    title: "Cleaning House: The Impact of Information Technology Monitoring on Employee Theft and Productivity"
    author: Lamar Pierce, Daniel C. Snow, Andrew McAfee
    year: 2015
    publisher: Management Science
    url: https://doi.org/10.1287/mnsc.2014.2103
    accessed: 2026-12-19
    kind: study
reviewed: 2026-12-19
---

## What to do

- **When you measure compliance by watching people:** treat the observed rate as a ceiling and check it against records people do not notice. An electronic system that logged every use of hand rub and soap found 3.75 hand hygiene events per dispenser per hour within sight of auditors against 1.48 at dispensers out of sight at the same time, with the rise starting after the auditors arrived {{srigley-2014}}.
- **When you want less theft or rule-breaking:** monitoring aimed at the misconduct can work. In 392 restaurants run by five firms, adopting theft-monitoring software reduced theft and raised productivity, mainly because staff changed their behaviour rather than because staff left {{pierce-2015}}.
- **When the work depends on people improving the process themselves:** do not maximise visibility. On a phone factory's lines, a modest increase in group-level privacy raised performance in a field experiment {{bernstein-2012}}.
- **When you pilot a new tool, schedule or layout:** compare it with a group measured the same way, not only with the numbers before the change. No workplace study has tested this remedy, but a review found that being studied often changes behaviour by an unknown amount {{mccambridge-2014}}, and the famous lighting gains did not appear in the recovered data {{levitt-list-2011}}.

## Origin

Western Electric ran a series of studies at its Hawthorne Works near Chicago, starting with illumination tests from 1924 to 1927 and moving to the relay assembly test room from 1927 {{hbs-illumination}}. Fritz Roethlisberger of Harvard Business School and William J. Dickson of Western Electric published the full account in 1939 {{roethlisberger-dickson-1939,hbs-effect}}; a 2014 review dates the whole programme to 1924–1933 {{mccambridge-2014}}. The term “Hawthorne effect” was first used in a 1953 methods textbook chapter by J. R. P. French {{mccambridge-2014}}. It usually means “subjects in behavioral studies change their performance in response to being observed” {{hbs-effect}}.

## Mechanism

The usual story is that attention itself, being singled out and watched, raises effort whatever the experimenters change. In the relay room the researchers listed the special attention the women received as one possible cause, alongside rest breaks, shorter hours, pay incentives and small-group dynamics {{hbs-illumination}}. Modern reviews treat it as one of several research participation effects: people who know they are studied may act more as they think they should, which can bias any evaluation that relies on observation {{mccambridge-2014}}.

## In practice

- Hospital audits: when auditors were visible, hand hygiene events in hallways ran about 2.5 times higher (3.75 per dispenser per hour) than at dispensers out of sight at the same time (1.48), with no change inside patient rooms {{srigley-2014}}.
- The authors concluded this calls into question publicly reported compliance rates measured by direct observation {{srigley-2014}}; the same caution applies to any KPI gathered by watching people.
- Observation can also lower output. At a large mobile phone factory in China, a modest increase in group-level privacy on the line “sustainably and significantly” improved performance, because workers who were watched spent effort concealing how they actually worked {{bernstein-2012}}.

## Where it breaks

The founding result is weak. The illumination tests found “no significant correlation between productivity and light levels” {{hbs-illumination}}, and when Levitt and List recovered the lost illumination data they wrote that “existing descriptions of supposedly remarkable data patterns prove to be entirely fictional”, finding only subtler effects {{levitt-list-2011}}. In the relay room, researchers were unsure what drove the rise in output {{hbs-illumination}}. The Bernstein factory shows watching can cut performance as well as raise it {{bernstein-2012}}.

## Evidence

A 2014 systematic review of 19 studies found most reported some effect of being studied, but judged significant biases likely and concluded that “little can be securely known” about when it operates, how, or how large it is {{mccambridge-2014}}. Field measurements like the hand hygiene audit show clear observation effects in specific settings {{srigley-2014}}. Graded Moderate: observation effects are real in some settings, but the general rule and the Hawthorne origin story both claim more than the evidence supports.
