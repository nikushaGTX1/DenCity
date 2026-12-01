// Static hosts return 404 for client-side routes like /admin unless a rewrite rule
// is configured. Copy index.html to each route folder (and 404.html) so the app
// loads on direct visits without any host configuration.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const out = 'dist/DenCity/browser';
const routes = ['admin', 'prices', 'doctors'];

for (const r of routes) {
  mkdirSync(join(out, r), { recursive: true });
  copyFileSync(join(out, 'index.html'), join(out, r, 'index.html'));
}
copyFileSync(join(out, 'index.html'), join(out, '404.html'));
console.log(`SPA fallback written for: ${routes.join(', ')}, 404.html`);
