// Fingerprint of what public/figures/<slug>.webp is cut from. Written to
// public/figures/manifest.json by npm run figures and checked by npm run validate.
import { createHash } from 'node:crypto';

export const figureKey = (fig) =>
  fig?.file
    ? createHash('sha256')
        .update(JSON.stringify([fig.file, fig.crop ?? null, fig.fit ?? null, fig.focus ?? null, fig.kind ?? null]))
        .digest('hex')
        .slice(0, 16)
    : null;
