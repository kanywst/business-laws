import type { DOMAINS, KINDS, EVIDENCE, VERDICTS, ERAS, FIELDS, ATTRIBUTION_STATUS, RELATIONS, SOURCE_KINDS } from './schema';

export type Lang = 'en' | 'ja';
export const LANGS: Lang[] = ['en', 'ja'];

type Dict<K extends string> = Record<K, { en: string; ja: string }>;

export const domainLabel: Dict<(typeof DOMAINS)[number]> = {
  market: { en: 'Markets & competition', ja: '市場・競争' },
  innovation: { en: 'Innovation', ja: 'イノベーション' },
  organization: { en: 'Organizations & people', ja: '組織・人事' },
  decision: { en: 'Decisions & bias', ja: '意思決定・認知バイアス' },
  marketing: { en: 'Marketing & consumers', ja: 'マーケティング・消費者行動' },
  risk: { en: 'Risk & uncertainty', ja: 'リスク・不確実性' },
};

export const domainShort: Dict<(typeof DOMAINS)[number]> = {
  market: { en: 'Markets', ja: '市場' },
  innovation: { en: 'Innovation', ja: 'イノベーション' },
  organization: { en: 'Organizations', ja: '組織' },
  decision: { en: 'Decisions', ja: '意思決定' },
  marketing: { en: 'Marketing', ja: 'マーケティング' },
  risk: { en: 'Risk', ja: 'リスク' },
};

export const kindLabel: Dict<(typeof KINDS)[number]> = {
  empirical: { en: 'Empirical finding', ja: '実証研究に基づく法則' },
  'rule-of-thumb': { en: 'Rule of thumb', ja: '経験則' },
  aphorism: { en: 'Saying', ja: '格言・比喩' },
  theory: { en: 'Theory', ja: '理論' },
};

export const evidenceLabel: Dict<(typeof EVIDENCE)[number]> = {
  strong: { en: 'Strong', ja: '強い' },
  moderate: { en: 'Moderate', ja: '中程度' },
  weak: { en: 'Weak', ja: '弱い' },
  unverified: { en: 'None found', ja: '証拠なし' },
};

export const evidenceHint: Dict<(typeof EVIDENCE)[number]> = {
  strong: { en: 'Replicated experiments or field data, ideally meta-analysed.', ja: '再現された実験や実地データがある。メタ分析があればなお良い。' },
  moderate: { en: 'Real support, but the size is contested or it holds only in some settings.', ja: '裏付けはあるが、効果の大きさに争いがあるか、条件付きでしか成り立たない。' },
  weak: { en: 'Case studies, anecdotes, a single small study, or failed replications.', ja: '事例・逸話・小規模な単発研究だけ、または再現に失敗している。' },
  unverified: { en: 'No empirical test found. Not the same as false.', ja: '実証的な検証が見つからない。間違いという意味ではない。' },
};

export const verdictLabel: Dict<(typeof VERDICTS)[number]> = {
  holds: { en: 'Holds up', ja: 'おおむね本当' },
  partly: { en: 'Partly true', ja: '条件付きで本当' },
  overstated: { en: 'Overstated', ja: '言い過ぎ' },
  myth: { en: 'Mostly myth', ja: 'ほぼ俗説' },
  untested: { en: 'Untested', ja: '未検証' },
};

export const verdictHint: Dict<(typeof VERDICTS)[number]> = {
  holds: { en: 'The claim, as people use it, survives the evidence.', ja: 'よく使われる形のままでも、証拠に耐える。' },
  partly: { en: 'True in some settings or in a narrower form.', ja: '一部の条件下、または狭い形でなら成り立つ。' },
  overstated: { en: 'Something real underneath, but the popular version claims too much.', ja: '芯はあるが、広まっている形は言い過ぎ。' },
  myth: { en: 'The popular version is not supported, or the story behind it is wrong.', ja: '広まっている形は支持されない。または元の話自体が違う。' },
  untested: { en: 'Nobody has tested it in a way that settles it.', ja: '白黒つけられる形で検証した人がいない。' },
};

export const eraLabel: Dict<(typeof ERAS)[number]> = {
  classic: { en: 'Before 1950', ja: '古典（1950年以前）' },
  'late-20c': { en: '1950–1999', ja: '20世紀後半' },
  contemporary: { en: '2000 onward', ja: '現代（2000年以降）' },
};

export const fieldLabel: Dict<(typeof FIELDS)[number]> = {
  economics: { en: 'Economics', ja: '経済学' },
  psychology: { en: 'Psychology', ja: '心理学' },
  management: { en: 'Management', ja: '経営学' },
  practitioner: { en: 'Practitioners', ja: '実務家の格言' },
  other: { en: 'Other', ja: 'その他' },
};

export const attributionLabel: Dict<(typeof ATTRIBUTION_STATUS)[number]> = {
  primary: { en: 'Original source checked', ja: '一次情報を確認' },
  secondhand: { en: 'Secondhand only', ja: '伝聞' },
  misattributed: { en: 'Commonly misattributed', ja: '誤って帰属されがち' },
  unverified: { en: 'Origin unverified', ja: '由来は未確認' },
};

export const relationLabel: Dict<(typeof RELATIONS)[number]> = {
  pair: { en: 'Two sides of the same coin', ja: '表裏一体' },
  similar: { en: 'Similar', ja: '似ている' },
  contradicts: { en: 'Pulls the other way', ja: '逆向きに働く' },
  refines: { en: 'Sharper version', ja: '精緻化した形' },
  mechanism: { en: 'Explains why', ja: '仕組みを説明する' },
};

export const sourceKindLabel: Dict<(typeof SOURCE_KINDS)[number]> = {
  primary: { en: 'Original', ja: '原典' },
  study: { en: 'Study', ja: '研究' },
  review: { en: 'Review', ja: 'レビュー' },
  critique: { en: 'Critique', ja: '批判・反証' },
  secondary: { en: 'Secondary', ja: '二次資料' },
};

const ui = {
  siteName: { en: 'Business Laws', ja: 'Business Laws' },
  tagline: { en: 'How true is it?', ja: 'それ、どこまで本当？' },
  intro: {
    en: 'The laws, rules and sayings people repeat about markets, organizations and decisions, each set beside where it came from, why it might work, where it breaks and how good the evidence is.',
    ja: '市場・組織・意思決定についてよく語られる法則や格言を、由来・仕組み・限界・証拠の強さと並べて置く。',
  },
  navMap: { en: 'Index', ja: '索引' },
  navLaws: { en: 'Laws', ja: '法則' },
  navCompare: { en: 'Compare', ja: '比較' },
  navTimeline: { en: 'Timeline', ja: '年表' },
  navGlossary: { en: 'Glossary', ja: '用語集' },
  navAbout: { en: 'About', ja: 'サイトについて' },
  search: { en: 'Search', ja: '検索' },
  searchPlaceholder: { en: 'Search laws, people, keywords…', ja: '法則名・人名・キーワードで検索…' },
  noResults: { en: 'Nothing matches.', ja: '該当なし' },
  evidence: { en: 'Evidence', ja: '証拠の強さ' },
  kind: { en: 'Kind', ja: '種別' },
  domain: { en: 'Domain', ja: '領域' },
  era: { en: 'Era', ja: '時代' },
  field: { en: 'Field', ja: '出自' },
  firstSeen: { en: 'First seen', ja: '初出' },
  attributedTo: { en: 'Attributed to', ja: '提唱者' },
  where: { en: 'Written down in', ja: '初出の媒体' },
  related: { en: 'Related laws', ja: '関連する法則' },
  hammurabi: { en: 'Engineering counterparts in Hammurabi', ja: 'エンジニアリングの法則（Hammurabi）' },
  sources: { en: 'Sources', ja: '出典' },
  accessed: { en: 'accessed', ja: '確認日' },
  reviewed: { en: 'Last reviewed', ja: '最終確認' },
  unknownYear: { en: 'Unknown', ja: '不明' },
  all: { en: 'All', ja: 'すべて' },
  sort: { en: 'Sort', ja: '並び順' },
  sortName: { en: 'Name', ja: '名前' },
  sortYear: { en: 'First seen', ja: '初出年' },
  sortEvidence: { en: 'Evidence', ja: '証拠の強さ' },
  reset: { en: 'Reset', ja: 'リセット' },
  showing: { en: 'laws', ja: '件' },
  compareThis: { en: 'Compare', ja: '比較する' },
  compareIntro: {
    en: 'Put two or three laws side by side. Pick from the lists, or start from a pairing below.',
    ja: '2〜3 個の法則を並べて比べる。リストから選ぶか、下の組み合わせから始める。',
  },
  compareSlot: { en: 'Pick a law', ja: '法則を選ぶ' },
  compareSlots: { en: 'First law|Second law|Third law (optional)', ja: '1つ目|2つ目|3つ目（任意）' },
  close: { en: 'Close', ja: '閉じる' },
  themeShort: { en: 'Auto|Light|Dark', ja: '自動|ライト|ダーク' },
  swipe: { en: 'Swipe sideways to see the other laws', ja: '横にスワイプで他の法則' },
  byEvidence: { en: 'strongest evidence first', ja: '証拠の強い順' },
  moreFilters: { en: 'More filters', ja: 'その他の条件' },
  filters: { en: 'Filters', ja: '絞り込み' },
  seeAlso: { en: 'See also', ja: '関連' },
  inText: { en: 'in text', ja: '本文に一致' },
  sources_n: { en: 'sources', ja: '出典' },
  pairings: { en: 'Pairings worth comparing', ja: '比べると面白い組み合わせ' },
  timelineIntro: {
    en: 'When each law was first written down, as far as the sources show. Laws with no traceable origin sit at the end.',
    ja: '各法則が最初に文字になった時期（出典で確認できる範囲）。由来をたどれないものは末尾に置く。',
  },
  undated: { en: 'No traceable date', ja: '時期を特定できない' },
  glossaryIntro: {
    en: 'Pairs of terms that get mixed up, and the line between them.',
    ja: '混同しやすい用語の組と、その境目。',
  },
  mapIntro: {
    en: 'Every law, by domain. The three bars next to each one show how strong the evidence is; the mark after them says whether the popular version survives it.',
    ja: '全法則を領域ごとに並べた。各項目の 3 本の棒が証拠の強さ、その後ろの印が「広まっている形のまま通用するか」を示す。',
  },
  legend: { en: 'Evidence', ja: '証拠の強さ' },
  inOneLine: { en: 'In one line', ja: '一言でいうと' },
  onThisPage: { en: 'On this page', ja: 'このページ' },
  verdict: { en: 'How true?', ja: 'どこまで本当？' },
  claim: { en: 'The claim', ja: '言われていること' },
  origin: { en: 'Origin', ja: '由来' },
  lawsCount: { en: 'laws', ja: '法則' },
  langSwitch: { en: '日本語', ja: 'English' },
  theme: { en: 'Toggle dark mode', ja: 'ダークモード切替' },
  skip: { en: 'Skip to content', ja: '本文へ移動' },
  footer: {
    en: 'Text under CC BY-SA 4.0, code under MIT. Every claim is sourced; corrections welcome on GitHub.',
    ja: '本文は CC BY-SA 4.0、コードは MIT。主張にはすべて出典を付けている。誤りは GitHub で指摘してほしい。',
  },
  sister: { en: 'Engineering laws: Hammurabi', ja: 'エンジニアリングの法則: Hammurabi' },
  backToLaws: { en: 'All laws', ja: '法則一覧' },
  readMore: { en: 'Read', ja: '読む' },
  remove: { en: 'Remove', ja: '外す' },
  credits: { en: 'Picture credits', ja: '画像の出典' },
  whatHolds: { en: 'What holds', ja: '通用する点' },
  whatFails: { en: "What doesn't", ja: '通用しない点' },
  citeThis: { en: 'Cite this page', ja: 'このページを引用する' },
  copy: { en: 'Copy', ja: 'コピー' },
  copied: { en: 'Copied', ja: 'コピーしました' },
  howGraded: { en: 'How we grade', ja: '判定の基準' },
  themeAuto: { en: 'Theme: Auto (follows system)', ja: 'テーマ：自動（システムに合わせる）' },
  themeLight: { en: 'Theme: Light', ja: 'テーマ：ライト' },
  themeDark: { en: 'Theme: Dark', ja: 'テーマ：ダーク' },
  picture: { en: 'Picture', ja: '画像' },
} as const;

export type UiKey = keyof typeof ui;
export const t = (lang: Lang, key: UiKey) => ui[key][lang];
export const L = <K extends string>(dict: Dict<K>, key: K, lang: Lang) => dict[key][lang];

// why a candidate is not in the catalogue (About page; data/exclusions.json "reason")
export const exclusionReason = {
  hammurabi: { en: 'Already in Hammurabi', ja: 'Hammurabi に収録済み' },
  engineering: { en: 'Engineering-specific', ja: 'エンジニアリング固有' },
  'out-of-scope': { en: 'Outside business', ja: 'ビジネスの範囲外' },
  merged: { en: 'Covered inside another entry', ja: '別の項目の中で扱う' },
  deferred: { en: 'Candidate for a later round', ja: '次回以降の候補' },
  'no-source': { en: 'No traceable source', ja: '出典をたどれない' },
} as const;
