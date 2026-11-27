// Shared page pieces, pulled straight from index.html so every page
// uses the exact same header, footer and icon sprite as the home page.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

export const ASSET_V = 5; // bump when CSS/JS change so browsers fetch fresh files
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const home = readFileSync(join(ROOT, 'index.html'), 'utf8');

const between = (start, end) => {
  const a = home.indexOf(start);
  const b = home.indexOf(end, a);
  if (a < 0 || b < 0) throw new Error(`Marker not found in index.html: ${start} / ${end}`);
  return home.slice(a, b);
};

const SPRITE = between('<!-- ================= ICON SPRITE', '<!-- ================= HEADER');
const HEADER = between('<!-- ================= HEADER', '<main id="main">');
const FOOTER = between('<!-- ================= FOOTER', '<script src="https://cdn.jsdelivr.net/npm/gsap');

// Prefix relative links (not #anchors, http, mailto, tel) so pages in sub-folders work.
export const rebase = (html, prefix) =>
  prefix
    ? html.replace(/(href|src)="(?!https?:|#|mailto:|tel:|data:|\/)([^"]*)"/g, (_, attr, url) => `${attr}="${prefix}${url}"`)
    : html;

export const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;');

export function head({ title, description, canonical, prefix = '', schema = '' }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${description}" />
  <meta name="theme-color" content="#1A243F" />
  <link rel="canonical" href="${canonical}" />
  <link rel="icon" href="${prefix}assets/img/logo-mark.svg" type="image/svg+xml" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="${canonical}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}assets/css/style.css?v=${ASSET_V}" />
  <script>document.documentElement.classList.add('js');</script>
${schema}
</head>`;
}

export function shell({ prefix = '', activeNav = '', activeHref = '' }) {
  let header = rebase(HEADER, prefix).replace(' class="active"', '');
  if (activeHref) {
    // Highlight a plain nav link, e.g. activeHref: 'contact.html'
    header = header.replace(`<li><a href="${prefix}${activeHref}">`, `<li><a href="${prefix}${activeHref}" class="active" aria-current="page">`);
  }
  if (activeNav) {
    // Highlight the matching top-level nav item
    header = header.replace(`<button class="nav-trigger" aria-expanded="false">${activeNav}`, `<button class="nav-trigger is-current" aria-expanded="false">${activeNav}`);
  }
  return {
    top: `<body>\n  <a class="skip-link" href="#main">Skip to content</a>\n  <div class="scroll-progress" aria-hidden="true"></div>\n\n  ${SPRITE}${header}`,
    bottom: `${rebase(FOOTER, prefix)}<script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js" defer></script>
  <script src="https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js" defer></script>
  <script src="${prefix}assets/js/main.js?v=${ASSET_V}" defer></script>
</body>
</html>
`,
  };
}

// Reusable audit-form CTA (same markup/behaviour as the home page)
export function auditCta({ heading, text, preselect = [] }) {
  const opts = ['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Other marketplace', 'Not selling yet'];
  const pills = opts
    .map((o) => `<label><input type="checkbox" name="mp" value="${o}"${preselect.includes(o) ? ' checked' : ''} /><span>${o}</span></label>`)
    .join('\n                ');
  return `
    <section class="section cta" id="audit">
      <div class="container">
        <div class="cta-box">
          <div class="cta-bg" aria-hidden="true"><div class="glow glow-1"></div><div class="grid-lines"></div></div>
          <div class="cta-copy" data-reveal>
            <span class="eyebrow eyebrow-dark">Free account audit</span>
            <h2>${heading}</h2>
            <p>${text}</p>
            <ul class="checks light">
              <li><svg><use href="#i-check"/></svg>Free 1:1 consultation</li>
              <li><svg><use href="#i-check"/></svg>Custom growth strategy</li>
              <li><svg><use href="#i-check"/></svg>No obligation, just honest advice</li>
            </ul>
          </div>
          <form class="audit-form" data-reveal novalidate>
            <div class="f-row">
              <label>Your name<input type="text" name="name" required autocomplete="name" /></label>
              <label>Phone / WhatsApp<input type="tel" name="phone" required autocomplete="tel" pattern="[0-9+\\s-]{10,15}" /></label>
            </div>
            <label>Email<input type="email" name="email" required autocomplete="email" /></label>
            <label>Brand or store name<input type="text" name="brand" /></label>
            <fieldset>
              <legend>Where do you sell?</legend>
              <div class="pills">
                ${pills}
              </div>
            </fieldset>
            <button type="submit" class="btn btn-primary btn-lg btn-block magnetic">Get My Free Audit <svg><use href="#i-arrow"/></svg></button>
            <p class="form-msg" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>`;
}

export function faqBlock(faqs, intro = "Can't find your answer? Message us on WhatsApp and a marketplace expert will reply.") {
  const items = faqs
    .map(
      (f, i) => `
          <details class="acc"${i === 0 ? ' open' : ''}>
            <summary>${f.q}<span class="acc-icon"><svg><use href="#i-plus"/></svg></span></summary>
            <div class="acc-body"><p>${f.a}</p></div>
          </details>`
    )
    .join('');
  return `
    <section class="section faq">
      <div class="container faq-grid">
        <div class="faq-intro" data-reveal>
          <span class="eyebrow">FAQ</span>
          <h2>Questions sellers <span class="hl">ask us most</span></h2>
          <p>${intro}</p>
          <a href="https://wa.me/918267060697" class="btn btn-dark" target="_blank" rel="noopener"><svg><use href="#i-whatsapp"/></svg> Chat on WhatsApp</a>
        </div>
        <div class="accordion" data-reveal>${items}
        </div>
      </div>
    </section>`;
}

export function faqSchema(faqs) {
  const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');
  return `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })),
  })}
  </script>`;
}
