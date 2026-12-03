// Runs after `ng build`:
//  1. Copies index.html to each client-side route folder (and 404.html) so direct visits
//     to /admin, /prices, /doctors load the app on any static host.
//  2. Writes the public site address into index.html, robots.txt and sitemap.xml
//     (canonical links, share previews, structured data). Address comes from SITE_URL,
//     else Railway's RAILWAY_PUBLIC_DOMAIN, else localhost for local builds.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist/DenCity/browser';
const routes = ['admin', 'prices', 'doctors'];

const site = (
  process.env.SITE_URL ||
  (process.env.RAILWAY_PUBLIC_DOMAIN ? `https://${process.env.RAILWAY_PUBLIC_DOMAIN}` : 'http://localhost:4200')
).replace(/\/+$/, '');
for (const f of ['index.html', 'robots.txt', 'sitemap.xml']) {
  const p = join(out, f);
  writeFileSync(p, readFileSync(p, 'utf8').split('__SITE_URL__').join(site));
}

for (const r of routes) {
  mkdirSync(join(out, r), { recursive: true });
  copyFileSync(join(out, 'index.html'), join(out, r, 'index.html'));
}
copyFileSync(join(out, 'index.html'), join(out, '404.html'));
console.log(`Site address: ${site}`);
console.log(`SPA fallback written for: ${routes.join(', ')}, 404.html`);
