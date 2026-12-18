// Client behaviour shared by every page: theme, language switch, search.
interface Entry {
  slug: string;
  title: string;
  aliases: string[];
  phrase: string;
  summary: string;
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

function score(e: Entry, q: string): number {
  if (!q) return 0;
  const f = (s: string) => norm(s).indexOf(q);
  const t = f(e.title);
  if (t === 0) return 100;
  if (t > 0) return 80;
  if (e.aliases.some((a) => f(a) >= 0)) return 70;
  if (f(e.phrase) >= 0) return 60;
  if (f(e.people) >= 0) return 50;
  if (f(e.summary) >= 0) return 40;
  // body text only for queries long enough to mean something (2 chars in Japanese, 4 otherwise)
  const long = /[^\x00-\x7f]/.test(q) ? q.length >= 2 : q.length >= 4;
  if (long && f(e.text) >= 0) return 20;
  return 0;
}

// the same five marks as VerdictGlyph.astro
const GLYPH: Record<string, string> = {
  holds: '<circle cx="8" cy="8" r="6.5" fill="currentColor"/>',
  partly: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 0 0 13Z" fill="currentColor"/>',
  overstated: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 8V1.5A6.5 6.5 0 0 1 14.5 8Z" fill="currentColor"/>',
  myth: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  untested: '<circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.2 2"/>',
};
const glyph = (v: string) => `<svg viewBox="0 0 16 16" width="0.8em" height="0.8em" aria-hidden="true">${GLYPH[v] ?? ''}</svg>`;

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
  const render = async () => {
    let data: Entry[];
    try {
      data = await load();
    } catch {
      list.innerHTML = '';
      empty.classList.remove('hidden');
      return;
    }
    const q = norm(input.value);
    const scored = q
      ? data.map((e) => ({ e, s: score(e, q) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s)
      : data.map((e) => ({ e, s: 100 }));
    active = 0;
    // options hold no links (an option must not contain interactive content); clicks and Enter navigate
    list.innerHTML = scored
      .map(
        ({ e, s }, i) => `<li role="option" id="sr-${i}" aria-selected="${i === 0}" data-domain="${e.domain}" data-href="${dlg.dataset.base}laws/${e.slug}/" class="flex cursor-pointer items-start gap-3 border-b border-rule px-3 py-2.5 hover:bg-paper-2">
            <span class="min-w-0"><span class="head flex items-center gap-2 text-[1.05rem]"><span class="dmark"></span>${esc(e.title)}</span>${e.phrase !== e.title ? `<span class="saying block truncate text-[0.95rem] text-ink-2">${esc(e.phrase)}</span>` : ''}${s === 20 ? `<span class="block text-[0.78rem] italic text-ink-3">${esc(dlg.dataset.intext ?? '')}</span>` : ''}</span>
            <span class="ml-auto inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap pt-1 text-[0.8rem] ${e.verdict === 'myth' || e.verdict === 'overstated' ? 'text-accent' : 'text-ink-2'}">${glyph(e.verdict)}${esc(e.verdictLabel)}</span>
          </li>`,
      )
      .join('');
    empty.classList.toggle('hidden', scored.length > 0);
    input.setAttribute('aria-expanded', String(scored.length > 0));
    if (status && q) {
      status.textContent = scored.length === 1 ? status.dataset.one! : (status.dataset.many ?? '').replace('{n}', String(scored.length));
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
