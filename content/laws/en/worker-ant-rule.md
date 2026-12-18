---
title: The Worker Ant Rule (2-6-2)
aliases:
  - 2-6-2 rule
  - 2:6:2 rule
  - Hataraki-ari no hōsoku
phrase: "In any group, 20% work hard, 60% are average and 20% slack off. Remove the slackers and the ratio comes back."
summary: "A Japanese management saying dressed up as ant biology. Ant colonies do keep many workers idle, and that reserve helps colonies last, but no study found a fixed 2:6:2 split, regrouping results differ by species, and the human version is untested."
holds: "In Hokkaido University's ant studies idle workers took over when busy ones tired, and sorted Myrmica kotokui groups returned to the original spread."
fails: "Idle shares are put at 20-30% or about 50%, removed idle Temnothorax workers were not replaced in two weeks, and an organization model missed 2:6:2."
domain: organization
kind: rule-of-thumb
evidence: weak
verdict: overstated
era: late-20c
field: practitioner
first:
  year: null
  precision: unknown
  label: "Unverified; an ant version was cited in a 1983 lecture"
attribution:
  who: Unverified
  where: Unverified
  status: unverified
  note: "Often credited to Hokkaido University ant research, but that work began decades after the saying was in use and never reported a 2:6:2 split."
related:
  - { slug: pygmalion-effect, rel: mechanism }
  - { slug: dilbert-principle, rel: similar }
hammurabi:
  - { slug: pareto-principle, note: "The Pareto principle is a claim about skewed distributions (80/20); the worker ant rule adds a fixed three-way split and a claim that the split re-forms after removal, which Pareto never made." }
sources:
  - id: ndl-crd
    title: "誰がどのような方法で働きアリの法則を発見したのですか。"
    publisher: National Diet Library, Collaborative Reference Database
    url: https://crd.ndl.go.jp/reference/detail?page=ref_view&id=1000186011
    accessed: 2026-12-18
    kind: secondary
  - id: jawiki-ant
    title: "働きアリの法則"
    publisher: Wikipedia (Japanese)
    url: https://ja.wikipedia.org/wiki/%E5%83%8D%E3%81%8D%E3%82%A2%E3%83%AA%E3%81%AE%E6%B3%95%E5%89%87
    accessed: 2026-12-18
    kind: secondary
  - id: hokudai-2012
    title: "働くアリだけのグループにしても働かない個体が現れることを証明"
    author: Hokkaido University
    year: 2012
    publisher: Hokkaido University press release
    url: https://www.hokudai.ac.jp/news/121207_pr_agr.pdf
    accessed: 2026-12-18
    kind: primary
  - id: hasegawa-2016
    title: "Lazy workers are necessary for long-term sustainability in insect societies"
    author: Eisuke Hasegawa, Yasunori Ishii, Koichiro Tada, Kazuya Kobayashi, Jin Yoshimura
    year: 2016
    publisher: Scientific Reports
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC4754661/
    accessed: 2026-12-18
    kind: study
  - id: hokudai-2016
    title: "働かないアリはコロニーの長期的存続に必須であることが判明"
    author: Hokkaido University
    year: 2016
    publisher: Hokkaido University press release
    url: https://www.hokudai.ac.jp/news/160217_agr_pr.pdf
    accessed: 2026-12-18
    kind: primary
  - id: charbonneau-2017
    title: "Who needs 'lazy' workers? Inactive workers act as a 'reserve' labor force replacing active workers, but inactive workers are not replaced when they are removed"
    author: Daniel Charbonneau, Takao Sasaki, Anna Dornhaus
    year: 2017
    publisher: PLOS ONE
    url: https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0184074
    accessed: 2026-12-18
    kind: critique
  - id: president-2016
    title: "会社にも必要？「働かないアリ」の存在意義"
    author: 長谷川英祐
    year: 2016
    publisher: PRESIDENT Online
    url: https://president.jp/articles/-/18293
    accessed: 2026-12-18
    kind: secondary
  - id: kakinuma-2020
    title: "組織モデルによる「2:6:2 の法則」の検討"
    author: 柿沼英樹
    year: 2020
    publisher: KOZO KEIKAKU ENGINEERING, MAS
    url: https://mas.kke.co.jp/wp-content/uploads/2020/01/%E8%AB%96%E6%96%87_%E6%9F%BF%E6%B2%BC%E8%8B%B1%E6%A8%B9.pdf
    accessed: 2026-12-18
    kind: critique
reviewed: 2026-12-18
---

## Origin

The first author and first printed source are unverified. The National Diet Library's reference service could not find who ran the ant experiment behind the saying; it points to a 1983 Honda Prize lecture by Ilya Prigogine and quotes an ecologist who knew of no academic paper that is its source {{ndl-crd}}. Japanese Wikipedia says "2-6-2" was a rule about people in Japan from at least the 1960s and was only later tied to ants, citing a 1977 police magazine we could not check {{jawiki-ant}}. Hokkaido University's ant studies (2012 and 2016) are now the usual citation, but they came long after the saying {{hokudai-2012,hokudai-2016}}.

## Mechanism

In ants the proposed mechanism is response thresholds: workers differ in how strongly a task has to call before they respond, so the most sensitive ones do most of the work and the least sensitive rarely start {{hokudai-2012}}. When the busy workers tire, the idle ones take over tasks that must never stop, so a colony with idle workers lasts longer in simulation than one where all work at once {{hasegawa-2016,hokudai-2016}}. The business version assumes a similar self-sorting among people, with no mechanism stated.

## In practice

- Japanese business media present the rule as a lesson for managers; a 2016 PRESIDENT Online piece by Hasegawa uses the ant work to argue against management focused only on short-term efficiency {{president-2016}}.
- In the same piece Hasegawa says the "20% idle" figure was widely repeated but that nobody had actually checked it before his group did {{president-2016}}.
- Japanese HR writing uses "2:6:2" to talk about keeping the top 20% of core staff; Kakinuma notes this use and that the rule has not been tested in real organizations {{kakinuma-2020}}.

## Where it breaks

The ratio is not fixed. The same group's press release puts nearly idle workers at 20–30% of a colony {{hokudai-2016}}, while their paper cites estimates of about 50% inactive workers, observed about 66% of Myrmica kotokui behaviour as resting, and reports no 2:6:2 split {{hasegawa-2016}}. The regrouping claim depends on the species: in Myrmica kotokui, groups of only active or only idle workers returned to the original spread {{hokudai-2012}}, but in Temnothorax rugatulus, idle workers that were removed were not replaced even after two weeks {{charbonneau-2017}}. An agent-based model of a human organization did not converge to 2:6:2 either {{kakinuma-2020}}.

## Evidence

There is real field and lab data that ant colonies hold many inactive workers and that they act as a reserve {{hasegawa-2016,charbonneau-2017}}. There is no data for the fixed 2:6:2 split or for the human version; the only test we found on organizations is a simulation that did not reproduce it {{kakinuma-2020}}. Graded weak: the ant part is real but narrower than the saying, the ratio is folklore, and the claim that removed slackers always reappear failed in one species {{charbonneau-2017}}.
