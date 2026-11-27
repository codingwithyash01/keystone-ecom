// Clean URLs: every page is written as <folder>/index.html and linked as /folder/
// so visitors see keystoneecommerce.in/about-us/ instead of about.html.
// Templates can keep writing simple relative links (e.g. "../services.html");
// cleanLinks() turns them into clean, root-relative URLs at build time.
import { writeFileSync, mkdirSync } from 'node:fs';
import { posix, join, dirname } from 'node:path';
import { ROOT } from './partials.mjs';

export const SITE = 'https://keystoneecommerce.in';

// Pages whose public URL differs from their template name.
// about/contact match the URLs on the current live site, so existing links and rankings carry over.
const RENAME = { contact: 'contact-us', about: 'about-us' };

/** 'services/ads.html' -> '/services/ads/', 'index.html' -> '/', 'assets/x.css' -> '/assets/x.css' */
export function cleanPath(p) {
  if (!p.endsWith('.html')) return '/' + p;
  let s = p.slice(0, -5);
  if (s === 'index') return '/';
  if (s.endsWith('/index')) s = s.slice(0, -6);
  s = RENAME[s] || s;
  return `/${s}/`;
}

/** Where a page with old name 'services/ads.html' is written: 'services/ads/index.html' */
export function outFile(oldPath) {
  const c = cleanPath(oldPath);
  return c === '/' ? 'index.html' : `${c.slice(1)}index.html`;
}

/** Rewrite relative href/src and absolute site URLs in a page that used to live at oldPath */
export function cleanLinks(html, oldPath) {
  const dir = posix.dirname(oldPath);
  html = html.replace(/(href|src)="(?!https?:|#|mailto:|tel:|data:|\/)([^"#?]*)([^"]*)"/g, (m, attr, url, rest) => {
    if (!url) return m;
    const resolved = posix.normalize(posix.join(dir, url));
    return `${attr}="${cleanPath(resolved)}${rest}"`;
  });
  html = html.replace(/https:\/\/keystoneecommerce\.in\/([^"\s<\\]*?)\.html/g, (_, p) => SITE + cleanPath(`${p}.html`));
  return html;
}

/** Clean the links, then write the page into its folder */
export function writePage(oldPath, html) {
  const file = join(ROOT, outFile(oldPath));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, cleanLinks(html, oldPath));
  return cleanPath(oldPath);
}
