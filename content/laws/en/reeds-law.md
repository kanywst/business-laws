---
title: Reed's Law
aliases:
  - Group-forming network law
  - Law of the pack
phrase: "The value of a group-forming network grows exponentially with its size (2^N)."
summary: Networks that let users form groups gain value faster than ones that only connect pairs. That core insight is reasonable, but the exponential formula assumes every possible group is worth the same, and the data we found fit far slower growth.
holds: "Even its main critics, Briscoe, Odlyzko and Tilly, accept the core insight that there is value in group formation."
fails: "Facebook and Tencent data favoured a square in a 2015 comparison and a cube over the square in 2023. Neither result establishes exponential growth."
domain: market
kind: theory
evidence: weak
verdict: overstated
era: late-20c
field: other
first:
  year: 1999
  precision: exact
  label: "Spring 1999, Context magazine"
attribution:
  who: David P. Reed
  where: "“That Sneaky Exponential: Beyond Metcalfe's Law to the Power of Community Building”, Context magazine, Spring 1999; restated in “The Law of the Pack”, Harvard Business Review, February 2001"
  status: primary
related:
  - { slug: network-effects, rel: refines }
  - { slug: winner-take-all, rel: mechanism }
hammurabi:
  - { slug: metcalfes-law, note: "Metcalfe counts possible pairs (N squared); Reed counts possible groups (2^N) and claims group-forming networks out-compete pair-based ones. The same critique paper attacks both." }
  - { slug: dunbars-number, note: "Dunbar's number is about how many relationships a person can keep up; it is one reason the 2^N count of possible groups vastly overstates the groups that ever form." }
sources:
  - id: reed-1999
    title: "That Sneaky Exponential: Beyond Metcalfe's Law to the Power of Community Building"
    author: David P. Reed
    year: 1999
    publisher: Context magazine (author's online version)
    url: https://deepplum.com/gfn/reedslaw.html
    accessed: 2026-12-18
    kind: primary
  - id: reed-2001-hbr
    title: The Law of the Pack
    author: David P. Reed
    year: 2001
    publisher: Harvard Business Review
    url: https://hbr.org/2001/02/the-law-of-the-pack
    accessed: 2026-12-18
    kind: primary
  - id: briscoe-2006
    title: "Metcalfe's Law is Wrong"
    author: Bob Briscoe, Andrew Odlyzko and Benjamin Tilly
    year: 2006
    publisher: IEEE Spectrum
    url: https://spectrum.ieee.org/metcalfes-law-is-wrong
    accessed: 2026-12-18
    kind: critique
  - id: zhang-2015
    title: "Tencent and Facebook Data Validate Metcalfe's Law"
    author: Xing-Zhou Zhang, Jing-Jie Liu and Zhi-Wei Xu
    year: 2015
    publisher: Journal of Computer Science and Technology 30(2) (revised author version)
    url: https://xingzhou.ac.cn/pdf/zhang-JCST15-Tencent_update.pdf
    accessed: 2026-12-18
    kind: study
  - id: backstrom-2006
    title: "Group Formation in Large Social Networks: Membership, Growth, and Evolution"
    author: Lars Backstrom, Dan Huttenlocher, Jon Kleinberg, Xiangyang Lan
    year: 2006
    publisher: Proceedings of the 12th ACM SIGKDD Conference (author-hosted PDF)
    url: https://www.cs.cornell.edu/home/kleinber/kdd06-comm.pdf
    accessed: 2026-12-19
    kind: study
  - id: zhang-2023
    title: Facebook and Tencent Data Fit a Cube Law Better than Metcalfe’s Law
    author: Xing-Zhou Zhang and Zhi-Wei Xu
    year: 2023
    publisher: Journal of Computer Science and Technology
    url: https://www.sciopen.com/article/10.1007/s11390-022-2845-7
    accessed: 2026-12-22
    kind: study
reviewed: 2026-12-22
---

## What to do

- **When a pitch or model values a network by 2^N:** reject the formula. It makes every new member double a network's value, so 50,010 users would be worth about a thousand times 50,000 {{briscoe-2006}}, and fits to Tencent and Facebook data favoured Metcalfe's N² over Reed's 2^N by far {{zhang-2015}}.
- **When you add groups to a product:** seed each group through people's existing friends. In LiveJournal and DBLP data, the chance of joining a group rose with the number of friends already in it, with diminishing returns, and for moderate numbers of friends it was significantly higher when those friends knew each other {{backstrom-2006}}. These are observational data; we found no test of seeding groups this way.
- **When you judge which communities will grow:** do not read a tight-knit group as a growth signal. Groups with a very large number of triangles (three mutual friends) grew significantly less quickly than groups with relatively few {{backstrom-2006}}.
- **When you decide whether group features are worth building:** count the value of groups people actually form, not every group they could form. Reed's critics accept that group formation adds value but reject giving all possible groups equal value {{briscoe-2006}}. No study we found measured how much group features add to a network's value.

## Origin

David P. Reed set it out in an essay whose earlier version appeared as an online supplement to an article in Context magazine in Spring 1999 {{reed-1999}}. His argument: the number of non-trivial subsets that can be formed from N members is 2^N − N − 1, which grows as 2^N, so networks that let users form groups create value that grows exponentially {{reed-1999}}. He restated the idea for managers in “The Law of the Pack” in Harvard Business Review in February 2001 {{reed-2001-hbr}}.

## Mechanism

Reed sorts network value into three kinds: linear value from broadcasting to individual users (Sarnoff), square value from letting any two users transact (Metcalfe), and exponential value from “facilitating group affiliations” {{reed-1999}}. Because the count of possible groups outgrows the count of pairs, he argues that as a network gets large, value from group-forming “will out-compete both of the other categories” {{reed-1999}}.

## In practice

- Reed's own 1999 examples of group-forming networks were eBay and chat rooms, and he predicted that value would shift toward tools for ad hoc team collaboration such as eRoom and Excite Communities {{reed-1999}}.
- Critics treat it as part of the same bubble-era thinking: Briscoe, Odlyzko and Tilly write that Metcalfe's law “gave an air of credibility to the mad rush for growth and the neglect of profitability”, and say Reed's law leads to conclusions even more “obviously counterintuitive” {{briscoe-2006}}.

## Where it breaks

Four members can form 11 groups of at least two people. A fifth member raises the count to 26. All 15 new possibilities include that person. If the newcomer joins one existing conversation, a valuation that books 15 equally productive new groups has already assumed the outcome it needs to measure {{reed-1999,briscoe-2006}}.

- Not all groups are equal. Briscoe, Odlyzko and Tilly put the flaw in “the assignment of equal value to all connections or all groups” {{briscoe-2006}}.
- The arithmetic gives absurd results: by Reed's law “every new person on a network doubles its value”, so “a network with 50 010 people can't possibly be worth a thousand times as much as a network with 50 000 people” {{briscoe-2006}}.
- They keep the core idea, saying “its core insight—that there is value in group formation—is true”, but propose value growing roughly as n log(n) instead {{briscoe-2006}}.

## Evidence

We found no data that support 2^N growth. Zhang, Liu and Xu fitted Sarnoff's, Odlyzko's, Metcalfe's and Reed's functions to Tencent and Facebook user and value data and report that “Metcalfe's law by far fits the actual data the best” {{zhang-2015}}. The main published critique rejects the exponential form on logical grounds while accepting that groups add value {{briscoe-2006}}. Graded Weak and Overstated: the qualitative point stands, the formula does not.

In 2023 Zhang and Xu revisited both companies with newer data. A cubic curve fit network value better than a square, and costs also fit a cubic curve {{zhang-2023}}. The preferred curve changed with the data and the alternatives compared. Even a good fit for value leaves the margin unknown.
