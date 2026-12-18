---
title: Streisand Effect
aliases:
  - Censorship backfire
phrase: "Trying to hide something online only makes more people see it."
summary: Attempts to suppress information can draw far more attention to it than doing nothing. Real cases and some large-scale data support it in specific settings, but most suppression does not backfire, and bans of accounts have measurably reduced attention.
holds: "Streisand's suit took her house photo from six downloads to over 420,000 in a month, and China's 2014 Instagram block set off a VPN download spike."
fails: "Famous cases are picked because they backfired; in everyday life Goliath usually wins, and banning three influencers cut talk about them on Twitter."
domain: risk
kind: rule-of-thumb
evidence: moderate
verdict: overstated
era: contemporary
field: practitioner
first:
  year: 2005
  precision: exact
  label: "Named 5 January 2005; the Streisand lawsuit was in 2003"
attribution:
  who: Mike Masnick
  where: "Techdirt, “Since When Is It Illegal To Just Mention A Trademark Online?”, 5 January 2005"
  status: primary
  note: "Masnick named it after Barbra Streisand's 2003 lawsuit over an aerial photo of her Malibu house, but the post itself was about a resort's legal threat against Urinal.net."
related:
  - { slug: scarcity-principle, rel: similar }
hammurabi:
  - { slug: cobra-effect, note: "The cobra effect is an incentive that produces the opposite of its goal; the Streisand effect is a suppression attempt that produces the publicity it meant to prevent." }
sources:
  - id: masnick-2005
    title: Since When Is It Illegal To Just Mention A Trademark Online?
    author: Mike Masnick
    year: 2005
    publisher: Techdirt (Internet Archive copy)
    url: http://web.archive.org/web/20220204070348/https://www.techdirt.com/articles/20050105/0132239.shtml
    accessed: 2026-12-18
    kind: primary
  - id: jansen-martin-2015
    title: The Streisand Effect and Censorship Backfire
    author: Sue Curry Jansen, Brian Martin
    year: 2015
    publisher: International Journal of Communication 9, 656-671
    url: https://www.bmartin.cc/pubs/15ijc.pdf
    accessed: 2026-12-18
    kind: review
  - id: ccrp-lawsuit
    title: Barbra Streisand Sues to Suppress Free Speech Protection for Widely Acclaimed Website
    publisher: California Coastal Records Project
    url: http://www.californiacoastline.org/streisand/lawsuit.html
    accessed: 2026-12-18
    kind: primary
  - id: rcfp-2003
    title: Court throws out Streisand's invasion of privacy lawsuit
    year: 2003
    publisher: Reporters Committee for Freedom of the Press
    url: https://reporterscommittee.org/court-throws-out-streisands-invasion-privacy-lawsuit/
    accessed: 2026-12-18
    kind: secondary
  - id: hobbs-roberts-2018
    title: How Sudden Censorship Can Increase Access to Information
    author: William R. Hobbs, Margaret E. Roberts
    year: 2018
    publisher: American Political Science Review 112(3), 621-636
    url: https://www.cambridge.org/core/journals/american-political-science-review/article/how-sudden-censorship-can-increase-access-to-information/A913C96E2058A602F611DFEAC43506DB
    accessed: 2026-12-18
    kind: study
  - id: xue-2016
    title: "The Right to be Forgotten in the Media: A Data-Driven Study"
    author: Minhui Xue, Gabriel Magno, Evandro Cunha, Virgilio Almeida, Keith W. Ross
    year: 2016
    publisher: Proceedings on Privacy Enhancing Technologies
    url: https://petsymposium.org/2016/files/papers/The_Right_to_be_Forgotten_in_the_Media__A_Data-Driven_Study.pdf
    accessed: 2026-12-18
    kind: study
  - id: jhaver-2021
    title: Evaluating the Effectiveness of Deplatforming as a Moderation Strategy on Twitter
    author: Shagun Jhaver, Christian Boylston, Diyi Yang, Amy Bruckman
    year: 2021
    publisher: Proceedings of the ACM on Human-Computer Interaction 5(CSCW2)
    url: https://doi.org/10.1145/3479525
    accessed: 2026-12-18
    kind: critique
  - id: proserpio-zervas-2017
    title: "Online Reputation Management: Estimating the Impact of Management Responses on Consumer Reviews"
    author: Davide Proserpio, Georgios Zervas
    year: 2017
    publisher: Marketing Science 36(5), 645-665
    url: https://doi.org/10.1287/mksc.2017.1043
    accessed: 2026-12-19
    kind: study
  - id: ananthakrishnan-2025
    title: "Book Bans in American Libraries: Impact of Politics on Inclusive Content Consumption"
    author: Uttara M. Ananthakrishnan, Naveen Basavaraj, Sabari Rajan Karmegam, Ananya Sen, Michael D. Smith
    year: 2025
    publisher: Marketing Science 44(4), 933-953
    url: https://doi.org/10.1287/mksc.2024.0716
    accessed: 2026-12-19
    kind: study
  - id: gmu-2025
    title: Book bans are not what they seem
    author: Ali Kaan Tanju
    year: 2025
    publisher: Costello College of Business, George Mason University
    url: https://business.gmu.edu/news/2025-03/book-bans-are-not-what-they-seem
    accessed: 2026-12-19
    kind: secondary
reviewed: 2026-12-19
---

## What to do

- **When a customer posts a harsh review or complaint:** answer it in public instead of asking for removal or threatening. TripAdvisor hotels that started responding to reviews got ratings 0.12 stars higher and 12% more reviews, and received fewer but longer negative reviews {{proserpio-zervas-2017}}. The study compared responding with not responding; it did not test removal requests or threats.
- **Before you send a legal threat over criticism:** assume the letter itself will be published, and judge how it reads to a stranger. Streisand's multimillion-dollar suit over a photo downloaded six times made it an internet hit, downloaded over 420,000 times within a month; the suit was dismissed and she was ordered to pay the defendants' fees {{jansen-martin-2015,rcfp-2003}}. No study has compared threatening with staying silent across many cases; this rests on case analysis.
- **When you need something taken down:** use the platform's own process rather than a public fight. In the two quantitative checks we found, that mostly did not backfire: among people whose Google-delisted news links UK media then republished, fewer than half became more visible (22 measured on Google Trends, 44 on Twitter), and banning three influencers cut conversation about them on Twitter {{xue-2016,jhaver-2021}}. Do not expect the item to vanish: in 2016, for more than half of the requesters the delisted link still appeared in the first 20 results on google.com {{xue-2016}}.
- **Do not block or ban something people already use or want:** that is where backfire has been measured. China's 2014 Instagram block sent millions of users to VPNs and on to other blocked sites, and library circulation of the 25 most-banned US books rose 12% after bans, in data from 38 states {{hobbs-roberts-2018,ananthakrishnan-2025,gmu-2025}}.
- **When you are the one being silenced:** make the attempt public. Banned books that were tweeted about heavily saw an even larger rise in circulation {{ananthakrishnan-2025,gmu-2025}}. Jansen and Martin conclude that media coverage is crucial to triggering backfire and is best approached through respected third parties, but that comes from case analysis, not a test {{jansen-martin-2015}}.

## Origin

Mike Masnick coined the name on Techdirt on 5 January 2005, in a post about the Marco Beach Ocean Resort sending a legal demand to Urinal.net, a site of urinal photos, for using the resort's name. He asked how long it would take lawyers to realise that trying to repress something online makes it seen by many more people, and ended: “Let's call it the Streisand Effect” {{masnick-2005}}. The reference was to Barbra Streisand's 2003 privacy suit against the photographer Kenneth Adelman, whose California Coastal Records Project had published an aerial photo of her Malibu house among thousands of coastline images {{jansen-martin-2015}}. Before the suit the photo had been downloaded six times, two of them by her lawyers; within a month of the publicity it was downloaded over 420,000 times {{jansen-martin-2015}}. In December 2003 the Los Angeles Superior Court dismissed the suit under California's anti-SLAPP statute and ordered her to pay the defendants' fees, which the project puts at $177,107.54 {{rcfp-2003,ccrp-lawsuit}}.

## Mechanism

A suppression attempt is itself news: it tells people the material exists, and forbidden material has its own lure {{jansen-martin-2015}}. Jansen and Martin frame backfire as what happens when the censor's usual tactics for limiting outrage fail: hiding the censorship, devaluing the target, reinterpreting the action, using official channels, and intimidation and rewards {{jansen-martin-2015}}. When a block hits something people already use, the workarounds they learn also expose them to other blocked content {{hobbs-roberts-2018}}.

## In practice

- The original case was a business one: a resort's cease-and-desist over a trademark mention, which Techdirt then published to a wider audience {{masnick-2005}}.
- Fox News sued Al Franken over the phrase “fair and balanced” in his book title; Fox lost, and the publicity sent the book to the top of bestseller lists {{jansen-martin-2015}}.
- McDonald's libel suit against two activists over a leaflet (the McLibel case) became the centre of an international campaign against the company {{jansen-martin-2015}}.

## Where it breaks

Famous cases are selected because they backfired. Jansen and Martin note that in everyday life Goliath usually does prevail, and they examine cases where no backfire occurred {{jansen-martin-2015}}. A study of more than 49 million tweets found that permanently banning three high-profile influencers significantly reduced conversation about them on Twitter {{jhaver-2021}}. Among people whose Google-delisted news links were republished by UK media, fewer than half of those measured (22 on Google Trends, 44 on Twitter) became more visible afterwards {{xue-2016}}. Backfire depends on media exposure and on the target being willing and able to fight; quiet, well-hidden suppression often works {{jansen-martin-2015}}.

## Evidence

Most of the literature is case studies, including the main academic treatment {{jansen-martin-2015}}. The strongest quantitative support is from state censorship: after China's sudden 2014 Instagram block, VPN downloads spiked and users reached other blocked sites {{hobbs-roberts-2018}}. The strongest quantitative counterevidence is the deplatforming study {{jhaver-2021}}. Graded Moderate: real data support it in some settings, but “suppression always backfires” is overstated.
