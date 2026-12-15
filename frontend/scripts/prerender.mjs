// scripts/prerender.mjs
// Runs after `vite build`: renders every route to static HTML so search engines
// and link previews see real content, then writes sitemap.xml and 404.html.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const { render, ROUTES, NOT_FOUND_ROUTE, headTags, SERVICES, SITE_URL } = await import(
  pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href
);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--head-tags-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing the <!--head-tags--> marker or the empty #root div');
}

async function page(route, url) {
  const service = SERVICES.find((s) => `/${s.slug}` === route.path);
  return template
    .replace('<!--head-tags-->', headTags(route, { service }))
    .replace('<div id="root"></div>', `<div id="root">${await render(url)}</div>`);
}

for (const route of ROUTES) {
  // "/" -> index.html, "/schedule" -> schedule.html (served at /schedule via cleanUrls)
  const file = route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`;
  fs.writeFileSync(path.join(dist, file), await page(route, route.path));
  console.log(`prerendered ${route.path} -> dist/${file}`);
}
fs.writeFileSync(path.join(dist, '404.html'), await page(NOT_FOUND_ROUTE, '/404'));
console.log('prerendered 404 -> dist/404.html');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${ROUTES.map((r) => `  <url><loc>${SITE_URL}${r.path}</loc></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap);
console.log('wrote dist/sitemap.xml');

fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
