// Builds every generated page, then sitemap.xml and robots.txt.
// Run:  npm run build   (or: node scripts/build-all.mjs)
import { readdirSync, statSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { ROOT } from './partials.mjs';
import { SITE } from './urls.mjs';

await import('./build-marketplaces.mjs');
await import('./build-services.mjs');
await import('./build-pages.mjs');
await import('./build-about.mjs');
await import('./build-packages.mjs');

// ---- sitemap.xml: every folder with an index.html is a page ----
const SKIP = new Set(['assets', 'scripts', 'docs', 'node_modules', '.git', '.claude']);
const pages = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full);
    else if (name === 'index.html') {
      const html = readFileSync(full, 'utf8');
      if (/<meta name="robots" content="[^"]*noindex/.test(html)) continue;
      const rel = relative(ROOT, dir).split(sep).join('/');
      pages.push({ loc: rel ? `${SITE}/${rel}/` : `${SITE}/`, depth: rel ? rel.split('/').length : 0, mtime: statSync(full).mtime });
    }
  }
})(ROOT);

pages.sort((a, b) => a.depth - b.depth || a.loc.localeCompare(b.loc));
const priority = (p) => (p.depth === 0 ? '1.0' : p.depth === 1 ? '0.8' : '0.7');
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${p.loc}</loc><lastmod>${p.mtime.toISOString().slice(0, 10)}</lastmod><priority>${priority(p)}</priority></url>`).join('\n')}
</urlset>
`;
writeFileSync(join(ROOT, 'sitemap.xml'), xml);
console.log(`built /sitemap.xml (${pages.length} pages)`);

// ---- robots.txt ----
if (!existsSync(join(ROOT, 'robots.txt')) || process.argv.includes('--robots')) {
  writeFileSync(
    join(ROOT, 'robots.txt'),
    `User-agent: *
Allow: /
Disallow: /scripts/
Disallow: /docs/

Sitemap: ${SITE}/sitemap.xml
`
  );
  console.log('built /robots.txt');
}
