// Runs after `astro build`. The Cloudflare adapter routes every path that is
// not a known static file through the Pages Function (sitemaps, 404s, bot
// probes included). Only the Content API needs it, so narrow the function to
// /api/* and let Pages serve everything else, 404 page included, as static
// files. Keeps function invocations to actual API calls.
import { writeFileSync } from 'node:fs';

writeFileSync(
  new URL('../dist/_routes.json', import.meta.url),
  JSON.stringify({ version: 1, include: ['/api/*'], exclude: [] }, null, 2) + '\n',
);
console.log('dist/_routes.json: function only on /api/*');
