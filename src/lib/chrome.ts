// Client behaviour shared by every page: theme, language switch, search.
interface Entry {
  slug: string;
  title: string;
  aliases: string[];
  phrase: string;
  summary: string;
  situations: string;
  domain: string;
  domainLabel: string;
  verdict: string;
  verdictLabel: string;
  text: string;
  people: string;
}

const norm = (s: string) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    // fold katakana into hiragana so either matches
    .replace(/[\u30a1-\u30f6]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x60))
    .replace(/[\s・＝=\-–—'’"“”「」『』()（）]/g, '');

function scoreTerm(e: Entry, q: string): number {
  if (!q) return 0;
  const f = (s: string) => norm(s).indexOf(q);
  const t = f(e.title);
  if (t === 0) return 100;
  if (t > 0) return 80;
  if (e.aliases.some((a) => f(a) >= 0)) return 70;
  if (f(e.phrase) >= 0) return 60;
  if (f(e.situations) >= 0) return 55;
  if (f(e.people) >= 0) return 50;
  if (f(e.summary) >= 0) return 40;
  // body text only for queries long enough to mean something (2 chars in Japanese, 4 otherwise)
  const long = /[^\x00-\x7f]/.test(q) ? q.length >= 2 : q.length >= 4;
  if (long && f(e.text) >= 0) return 20;
  return 0;
}

const STOP = new Set(['a', 'an', 'and', 'for', 'how', 'in', 'is', 'of', 'on', 'or', 'the', 'to', 'when', 'with']);
const terms = (raw: string) => {
  const all = raw.normalize('NFKC').toLowerCase().split(/\s+/).filter(Boolean);
  const kept = all.filter((w) => !STOP.has(w));
  return (kept.length ? kept : all).map(norm).filter(Boolean);
};

/** The whole query as typed, or else every word somewhere in the entry (as good as its weakest word). */
function score(e: Entry, raw: string): number {
  const whole = scoreTerm(e, norm(raw));
  const words = terms(raw);
  return words.length ? Math.max(whole, Math.min(...words.map((w) => scoreTerm(e, w)))) : whole;
}

/** Edit distance where swapping two neighbouring letters counts as one slip. */
function distance(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** For a query that matches nothing: total slips to reach words in the names, or null if too far. */
function slips(e: Entry, raw: string): number | null {
  const names = [e.title, ...e.aliases, e.people].join(' ').split(/[\s,・、]+/).map(norm).filter(Boolean);
  let total = 0;
  for (const w of terms(raw)) {
    const allowed = w.length >= 8 ? 2 : w.length >= 4 ? 1 : 0;
    const best = Math.min(...names.filter((n) => Math.abs(n.length - w.length) <= allowed).map((n) => distance(w, n)));
    if (best > allowed) return null;
    total += best;
  }
  return total;
}

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
}

function initSearch() {
  const dlg = document.getElementById('search-dialog') as HTMLDialogElement | null;
  const input = document.getElementById('search-input') as HTMLInputElement | null;
  const list = document.getElementById('search-results');
  const empty = document.getElementById('search-empty');
  if (!dlg || !input || !list || !empty) return;
  let index: Promise<Entry[]> | null = null;
  let active = 0;

  // one request however often it is asked for; a failure is retried on the next open
  const load = () => {
    index ??= fetch(dlg.dataset.index!)
      .then((r) => {
        if (!r.ok) throw new Error(`search index: HTTP ${r.status}`);
        return r.json() as Promise<Entry[]>;
      })
      .catch((err) => {
        index = null;
        throw err;
      });
    return index;
  };

  const status = document.getElementById('search-status');
  const near = document.getElementById('search-near');
  const render = async () => {
    let data: Entry[];
    try {
      data = await load();
    } catch {
      list.innerHTML = '';
      near?.classList.add('hidden');
      empty.classList.remove('hidden');
      return;
    }
    const q = norm(input.value);
    let scored = q
      ? data.map((e) => ({ e, s: score(e, input.value) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s)
      : data.map((e) => ({ e, s: 100 }));
    const guessed = !!q && scored.length === 0;
    if (guessed) {
      scored = data
        .map((e) => ({ e, d: slips(e, input.value) }))
        .filter((x): x is { e: Entry; d: number } => x.d !== null)
        .sort((a, b) => a.d - b.d)
        .map(({ e }) => ({ e, s: 90 }));
    }
    near?.classList.toggle('hidden', !(guessed && scored.length));
    active = 0;
    // options hold no links (an option must not contain interactive content); clicks and Enter navigate
    list.innerHTML = scored
      .map(
        ({ e, s }, i) => `<li role="option" id="sr-${i}" aria-selected="${i === 0}" data-domain="${e.domain}" data-href="${dlg.dataset.base}laws/${e.slug}/" class="flex cursor-pointer items-start gap-3 border-b border-rule px-3 py-2.5 hover:bg-paper-2">
            <span class="min-w-0"><span class="head flex items-center gap-2 text-[1.05rem]">${esc(e.title)}</span>${e.phrase !== e.title ? `<span class="saying block truncate text-[0.95rem] text-ink-2">${esc(e.phrase)}</span>` : ''}${s === 20 ? `<span class="block text-[0.78rem] italic text-ink-3">${esc(dlg.dataset.intext ?? '')}</span>` : ''}</span>
            <span class="vtag ml-auto shrink-0 self-start text-[0.78rem]" data-v="${esc(e.verdict)}">${esc(e.verdictLabel)}</span>
          </li>`,
      )
      .join('');
    empty.classList.toggle('hidden', scored.length > 0);
    input.setAttribute('aria-expanded', String(scored.length > 0));
    if (status && q) {
      status.textContent = scored.length === 1 ? status.dataset.one! : (status.dataset.many ?? '').replace('{n}', String(scored.length));
      if (guessed && scored.length && near) status.textContent = `${near.textContent} ${status.textContent}`;
    }
    mark();
  };

  const mark = () => {
    const items = list.querySelectorAll('li');
    items.forEach((li, i) => {
      li.setAttribute('aria-selected', String(i === active));
      li.classList.toggle('bg-paper-2', i === active);
    });
    if (items.length) input.setAttribute('aria-activedescendant', `sr-${active}`);
    else input.removeAttribute('aria-activedescendant');
    list.querySelector(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
  };

  const go = (li: Element | null, newTab = false) => {
    const url = (li as HTMLElement | null)?.dataset.href;
    if (!url) return;
    if (newTab) window.open(url, '_blank', 'noopener');
    else location.href = url;
  };

  const open = () => {
    if (dlg.open) return;
    dlg.showModal();
    input.select();
    void render();
  };

  document.getElementById('search-open')?.addEventListener('click', open);
  document.querySelectorAll<HTMLElement>('[data-open-search]').forEach((b) => b.addEventListener('click', open));
  document.getElementById('search-open')?.addEventListener('pointerenter', () => void load().catch(() => {}), { once: true });
  document.getElementById('search-close')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg.addEventListener('close', () => input.setAttribute('aria-expanded', 'false'));
  list.addEventListener('click', (e) => {
    const li = (e.target as HTMLElement).closest('li');
    go(li, e.metaKey || e.ctrlKey);
  });
  list.addEventListener('auxclick', (e) => {
    if (e.button === 1) go((e.target as HTMLElement).closest('li'), true);
  });
  input.addEventListener('input', () => void render());
  input.addEventListener('keydown', (e) => {
    // leave keys alone while an IME is composing (Safari reports the confirming Enter as keyCode 229)
    if (e.isComposing || e.keyCode === 229) return;
    const n = list.querySelectorAll('li').length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = Math.min(n - 1, active + 1);
      mark();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(0, active - 1);
      mark();
    } else if (e.key === 'Escape') {
      // first Esc clears the field, the second closes the dialog
      e.preventDefault();
      if (input.value) {
        input.value = '';
        void render();
      } else dlg.close();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(list.querySelector(`#sr-${active}`), e.metaKey || e.ctrlKey);
    }
  });
  document.addEventListener('keydown', (e) => {
    const tag = (e.target as HTMLElement).tagName;
    const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement).isContentEditable;
    if ((e.key === '/' && !typing) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
      e.preventDefault();
      open();
    }
  });
}

export function initChrome() {
  // three states: follow the system, light, dark
  const btn = document.getElementById('theme-toggle');
  const state = document.getElementById('theme-state');
  const media = matchMedia('(prefers-color-scheme: dark)');
  const apply = (mode: string) => {
    const root = document.documentElement;
    root.dataset.theme = mode;
    root.classList.toggle('dark', mode === 'dark' || (mode === 'auto' && media.matches));
    if (btn) {
      const label = btn.dataset[mode] ?? '';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
    if (state) state.textContent = (state.dataset.labels ?? 'auto|light|dark').split('|')[['auto', 'light', 'dark'].indexOf(mode)];
  };
  apply(document.documentElement.dataset.theme ?? 'auto');
  media.addEventListener('change', () => apply(document.documentElement.dataset.theme ?? 'auto'));
  btn?.addEventListener('click', () => {
    const order = ['auto', 'light', 'dark'];
    const next = order[(order.indexOf(document.documentElement.dataset.theme ?? 'auto') + 1) % 3];
    try {
      if (next === 'auto') localStorage.removeItem('theme');
      else localStorage.setItem('theme', next);
    } catch {
      // storage blocked: the choice lasts for this page only
    }
    apply(next);
  });

  // keep query (compare selections, filters) and hash when switching language
  // (set before any kind of activation, so middle-click and "open in new tab" carry them too)
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    const sync = () => {
      const u = new URL(a.href);
      u.search = location.search;
      u.hash = location.hash;
      a.href = u.toString();
    };
    for (const ev of ['pointerdown', 'focus', 'click', 'contextmenu']) a.addEventListener(ev, sync);
  });

  initSearch();
}
