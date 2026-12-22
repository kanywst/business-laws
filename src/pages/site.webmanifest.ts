import { asset } from '../lib/paths';

export const GET = () =>
  new Response(
    JSON.stringify({
      name: 'Business Laws',
      short_name: 'Business Laws',
      description: 'Business laws and the evidence behind them',
      start_url: asset('/'),
      scope: asset('/'),
      display: 'standalone',
      background_color: '#ffffff',
      theme_color: '#ffffff',
      icons: [
        { src: asset('/icon-192.png'), sizes: '192x192', type: 'image/png' },
        { src: asset('/icon-512.png'), sizes: '512x512', type: 'image/png' },
        { src: asset('/icon-maskable-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    }),
    { headers: { 'content-type': 'application/manifest+json' } },
  );
