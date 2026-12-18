const raw = import.meta.glob('../emblems/*.svg', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const bySlug = new Map(Object.entries(raw).map(([p, s]) => [p.split('/').pop()!.replace(/\.svg$/, ''), s]));

/** Inline SVG markup for a law's emblem, with sizing attributes stripped so CSS controls it. */
export function emblemSvg(slug: string): string {
  const s = bySlug.get(slug);
  if (!s) return '';
  return s
    .replace(/<\?xml[^>]*>/, '')
    .replace(/<svg([^>]*?)\s(width|height)="[^"]*"/g, '<svg$1')
    .replace(/<svg([^>]*?)\s(width|height)="[^"]*"/g, '<svg$1')
    .replace('<svg', '<svg aria-hidden="true" focusable="false"');
}
