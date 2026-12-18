// Client behaviour shared by every page: theme, language switch, search.
interface Entry {
  slug: string;
  title: string;
  aliases: string[];
  phrase: string;
  summary: string;
  domain: string;
  domainLabel: string;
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
  if (f(e.text) >= 0) return 20;
  return 0;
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
  let index: Entry[] | null = null;
  let active = 0;

  const load = async () => {
    if (!index) index = (await (await fetch(dlg.dataset.index!)).json()) as Entry[];
    return index;
  };

  const render = async () => {
    const data = await load();
    const q = norm(input.value);
    const hits = q
      ? data.map((e) => ({ e, s: score(e, q) })).filter((x) => x.s > 0).sort((a, b) => b.s - a.s).map((x) => x.e)
      : data;
    active = 0;
    list.innerHTML = hits
      .map(
        (e, i) => `<li role="option" id="sr-${i}" aria-selected="${i === 0}" data-domain="${e.domain}">
          <a href="${dlg.dataset.base}laws/${e.slug}/" class="flex items-start gap-3 border-b border-rule px-3 py-2.5 no-underline hover:bg-paper-2">
            <span class="min-w-0"><span class="head block text-[1.05rem]">${esc(e.title)}</span><span class="saying block truncate text-[0.95rem] text-ink-2">${esc(e.phrase)}</span></span>
            <span class="ml-auto inline-flex shrink-0 items-center gap-1.5 pt-1 text-[0.8rem] text-ink-3"><span class="dmark"></span>${esc(e.domainLabel)}</span>
          </a></li>`,
      )
      .join('');
    empty.classList.toggle('hidden', hits.length > 0);
    mark();
  };

  const mark = () => {
    list.querySelectorAll('li').forEach((li, i) => {
      li.setAttribute('aria-selected', String(i === active));
      li.querySelector('a')?.classList.toggle('bg-paper-2', i === active);
    });
    list.querySelector(`#sr-${active}`)?.scrollIntoView({ block: 'nearest' });
  };

  const open = () => {
    if (dlg.open) return;
    dlg.showModal();
    input.select();
    void render();
  };

  document.getElementById('search-open')?.addEventListener('click', open);
  document.getElementById('search-close')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  input.addEventListener('input', () => void render());
  input.addEventListener('keydown', (e) => {
    const n = list.querySelectorAll('li').length;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = Math.min(n - 1, active + 1);
      mark();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(0, active - 1);
      mark();
    } else if (e.key === 'Enter') {
      const a = list.querySelector<HTMLAnchorElement>(`#sr-${active} a`);
      if (a) location.href = a.href;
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
    if (state) state.textContent = mode === 'auto' ? 'auto' : mode === 'dark' ? 'dark' : 'light';
  };
  apply(document.documentElement.dataset.theme ?? 'auto');
  media.addEventListener('change', () => apply(document.documentElement.dataset.theme ?? 'auto'));
  btn?.addEventListener('click', () => {
    const order = ['auto', 'light', 'dark'];
    const next = order[(order.indexOf(document.documentElement.dataset.theme ?? 'auto') + 1) % 3];
    if (next === 'auto') localStorage.removeItem('theme');
    else localStorage.setItem('theme', next);
    apply(next);
  });

  // keep query (compare selections, filters) and hash when switching language
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => {
      const u = new URL(a.href);
      u.search = location.search;
      u.hash = location.hash;
      a.href = u.toString();
    });
  });

  initSearch();
}
