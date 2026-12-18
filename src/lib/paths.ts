import type { Lang } from '../i18n';

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Site-relative URL for a path, in the given language. path starts with "/". */
export function href(lang: Lang, path = '/') {
  const p = path.startsWith('/') ? path : `/${path}`;
  return `${BASE}${lang === 'ja' ? '/ja' : ''}${p}`;
}

/** Strip base and language prefix from a pathname, so the other language can be linked. */
export function pathWithoutLang(pathname: string) {
  let p = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  if (p === '/ja' || p.startsWith('/ja/')) p = p.slice(3) || '/';
  return p || '/';
}

export function asset(path: string) {
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

export const HAMMURABI = 'https://kanywst.github.io/hammurabi';
export const hammurabiHref = (lang: Lang, slug: string) => `${HAMMURABI}${lang === 'ja' ? '/ja' : ''}/laws/${slug}/`;
export const REPO = 'https://github.com/kanywst/business-laws';
