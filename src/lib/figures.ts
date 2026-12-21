import { existsSync } from 'node:fs';
import { join } from 'node:path';
import figures from '../../data/figures.json';

export interface Figure {
  kind: 'portrait' | 'scene' | 'logo' | 'chart';
  subject?: string;
  subject_ja?: string;
  file: string | null;
  page?: string;
  author?: string;
  license?: string;
  license_url?: string;
  focus?: 'top' | 'center';
  /** [x, y, w, h] fractions of the original to cut before squaring */
  crop?: number[];
  fit?: 'contain';
  why?: string;
}

const all = figures as Record<string, Figure>;

/** The figure for a law, only if its image has been fetched into public/figures. */
export function figureFor(slug: string): (Figure & { src: string }) | null {
  const f = all[slug];
  if (!f?.file) return null;
  const file = `figures/${slug}.webp`;
  if (!existsSync(join(process.cwd(), 'public', file))) return null;
  return { ...f, src: `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${file}` };
}

export function allFigures() {
  return all;
}
