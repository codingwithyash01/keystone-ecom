// Builds services.html (overview) and services/<slug>.html (one per service)
// Run:  node scripts/build-services.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, head, shell, auditCta, faqBlock, faqSchema } from './partials.mjs';
import { services } from './data/services.mjs';

const SITE = 'https://keystoneecommerce.in';
const ORANGE = '#F28C28';
const icon = (n) => `<svg><use href="#i-${n}"/></svg>`;
const plain = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&');

const marketplaces = [
  { slug: 'amazon', name: 'Amazon', color: '#FF9900', d: 'Seller Central, FBA &amp; Sponsored Ads' },
  { slug: 'flipkart', name: 'Flipkart', color: '#2874F0', d: 'Seller Hub, Flipkart Ads &amp; sale events' },
  { slug: 'meesho', name: 'Meesho', color: '#F43397', d: 'Bulk catalogs, pricing &amp; low returns' },
  { slug: 'myntra', name: 'Myntra', color: '#FF3F6C', d: 'Fashion onboarding, shoots &amp; EORS' },
];

function serviceHero(s, prefix) {
  const items = s.monthly.map((x, i) => `<li style="--i:${i}"><span class="tick">${icon('check')}</span>${x}</li>`).join('\n                ');
  return `
    <section class="hero page-hero">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <nav class="crumbs" aria-label="Breadcrumb" data-hero>
            <a href="${prefix}index.html">Home</a><span>/</span><a href="${prefix}services.html">Services</a><span>/</span><span aria-current="page">${s.name}</span>
          </nav>
          <span class="eyebrow eyebrow-dark" data-hero><span class="svc-pip">${icon(s.icon)}</span>${s.name}</span>
          <h1 data-hero>${s.h1}</h1>
          <p class="lead" data-hero>${s.lead}</p>
          <div class="hero-ctas" data-hero>
            <a href="#audit" class="btn btn-primary btn-lg magnetic">Get a Free Consultation ${icon('arrow')}</a>
            <a href="https://wa.me/918267060697?text=${encodeURIComponent(`Hi Keystone, I'd like to know more about ${plain(s.name)}.`)}" target="_blank" rel="noopener" class="btn btn-ghost-light btn-lg">${icon('whatsapp')} Talk on WhatsApp</a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
          <div class="mgr-card" data-draw data-tilt style="--mp:${ORANGE}">
            <div class="mgr-head">
              <span class="mgr-word mgr-word-sm">${s.name}</span>
              <span class="live"><i></i>Included</span>
            </div>
            <ul class="mgr-list">
                ${items}
            </ul>
            <div class="mgr-foot">
              <div><small>Works on</small><b>Amazon · Flipkart · Meesho · Myntra</b></div>
              <div class="mgr-bar" aria-hidden="true"><span></span></div>
            </div>
          </div>
          <div class="float-card fc-report">
            <span class="fc-icon">${icon(s.icon)}</span>
            <div><b>Dedicated specialist</b><small>Plus a manager who knows your brand</small></div>
          </div>
        </div>
      </div>
    </section>`;
}

function includedSection(s) {
  const cards = s.included
    .map(
      (it, i) => `
          <div class="inc-card" data-reveal>
            <div class="inc-top"><span class="inc-icon">${icon(it.icon)}</span><span class="inc-num">${String(i + 1).padStart(2, '0')}</span></div>
            <h3>${it.t}</h3>
            <p>${it.d}</p>
          </div>`
    )
    .join('');
  return `
    <section class="section included">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">What's included</span>
          <h2>Everything covered, <span class="hl">nothing left out</span></h2>
          <p>Here is exactly what our ${s.noun} team handles for you.</p>
        </div>
        <div class="inc-grid">${cards}
        </div>
      </div>
    </section>`;
}

function processSection(steps, title = 'How it <span class="hl">works</span>', sub = 'A simple, transparent process. You always know what we are doing and why.') {
  const html = steps
    .map(
      (r, i) => `
          <div class="step" data-reveal>
            <span class="step-num">0${i + 1}</span>
            <h3>${r.t}</h3>
            <p>${r.d}</p>
          </div>`
    )
    .join('');
  return `
    <section class="section process dark">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow eyebrow-dark">Our process</span>
          <h2>${title}</h2>
          <p>${sub}</p>
        </div>
        <div class="timeline">
          <div class="timeline-line" aria-hidden="true"><span class="timeline-fill"></span></div>${html}
        </div>
      </div>
    </section>`;
}

function beforeAfter(s) {
  return `
    <section class="section ba-section">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow">The Keystone difference</span>
          <h2>What changes when <span class="hl">we take over</span></h2>
        </div>
        <div class="ba">
          <div class="ba-card ba-before" data-reveal>
            <h3><span class="ba-badge">${icon('x')}</span>Instead of</h3>
            <ul>${s.insteadOf.map((x) => `<li>${icon('x')}${x}</li>`).join('')}</ul>
          </div>
          <span class="ba-arrow" aria-hidden="true">${icon('arrow')}</span>
          <div class="ba-card ba-after" data-reveal>
            <h3><span class="ba-badge">${icon('check')}</span>You get</h3>
            <ul>${s.youGet.map((x) => `<li>${icon('check')}${x}</li>`).join('')}</ul>
          </div>
        </div>
      </div>
    </section>`;
}

function stagesSection(s) {
  const tags = ['Start', 'Grow', 'Scale'];
  const cards = s.stages
    .map(
      (st, i) => `
          <div class="stage-card" data-reveal>
            <span class="stage-tag">${tags[i]}</span>
            <div class="stage-bars" aria-hidden="true">${[0, 1, 2].map((b) => `<i class="${b <= i ? 'on' : ''}"></i>`).join('')}</div>
            <h3>${st.t}</h3>
            <p>${st.d}</p>
          </div>`
    )
    .join('');
  return `
    <section class="section stages">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">For every stage</span>
          <h2>The right support for <span class="hl">where you are</span></h2>
        </div>
        <div class="stage-grid">${cards}
        </div>
      </div>
    </section>`;
}

function relatedServices(s) {
  const i = services.indexOf(s);
  const others = [1, 2, 3, 4].map((k) => services[(i + k) % services.length]);
  const cards = others
    .map(
      (o) => `
          <a class="rel-card rel-svc" href="${o.slug}.html" data-reveal style="--c:#1A243F">
            <span class="rel-icon">${icon(o.icon)}</span>
            <span class="rel-name">${o.name}</span>
            <span class="rel-desc">${o.short}</span>
            <span class="rel-go">${icon('arrow')}</span>
          </a>`
    )
    .join('');
  return `
    <section class="section related">
      <div class="container">
        <div class="section-head split" data-reveal>
          <div>
            <span class="eyebrow">Works even better with</span>
            <h2>Related <span class="hl">services</span></h2>
          </div>
          <a href="../services.html" class="btn btn-dark">All services ${icon('arrow')}</a>
        </div>
        <div class="rel-grid">${cards}
        </div>
      </div>
    </section>`;
}

function servicePage(s) {
  const prefix = '../';
  const canonical = `${SITE}/services/${s.slug}.html`;
  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: plain(s.name),
    serviceType: plain(s.name),
    description: s.description,
    url: canonical,
    areaServed: 'IN',
    provider: { '@type': 'ProfessionalService', name: 'Keystone Ecommerce', url: `${SITE}/` },
  })}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE}/services.html` },
      { '@type': 'ListItem', position: 3, name: plain(s.name), item: canonical },
    ],
  })}
  </script>
${faqSchema(s.faqs)}`;
  const { top, bottom } = shell({ prefix, activeNav: 'Services' });
  return `${head({ title: s.title, description: s.description, canonical, prefix, schema })}
${top}
  <main id="main" class="svc-page mp-page" style="--mp:${ORANGE}">
${serviceHero(s, prefix)}
${includedSection(s)}
${processSection(s.steps)}
${beforeAfter(s)}
${stagesSection(s)}
${faqBlock(s.faqs)}
${relatedServices(s)}
${auditCta({
  heading: `Let's talk about your ${s.noun}`,
  text: "Share a few details and we'll review your store and send a free, no-obligation action plan within 48 hours.",
})}
  </main>

  ${bottom}`;
}

/* ---------------- Services overview ---------------- */
const hubFaqs = [
  { q: 'Can I pick just one service?', a: 'Yes. You can start with a single service, such as ads or cataloging, and add more whenever you are ready.' },
  { q: 'Do you offer full account management packages?', a: 'Yes. Most clients choose a package that combines account management, listings, ads and reporting for one or more marketplaces.' },
  { q: 'Which marketplaces do your services cover?', a: 'Amazon, Flipkart, Meesho and Myntra, plus JioMart, Ajio, Nykaa and Shopify websites.' },
  { q: 'Is there a long-term contract?', a: 'We work on clear monthly terms. Talk to us about your needs and we will explain the options for your package.' },
  { q: 'How do we get started?', a: 'Book a free consultation. We review your store, suggest the right services and share a plan before you commit to anything.' },
];

function hubPage() {
  const canonical = `${SITE}/services.html`;
  const cards = services
    .map(
      (s, i) => `
          <a href="services/${s.slug}.html" class="svc-card${i === 0 ? ' featured' : ''}" data-reveal data-tilt>
            <span class="svc-icon">${icon(s.icon)}</span>
            <h3>${s.name}</h3>
            <p>${s.card}</p>
            <span class="svc-link">Learn more ${icon('arrow')}</span>${i === 0 ? '\n            <span class="svc-tag">Most popular</span>' : ''}
          </a>`
    )
    .join('');
  const mps = marketplaces
    .map(
      (m) => `
          <a class="rel-card" href="marketplaces/${m.slug}.html" data-reveal style="--c:${m.color}">
            <span class="rel-name">${m.name}</span>
            <span class="rel-desc">${m.d}</span>
            <span class="rel-go">${icon('arrow')}</span>
          </a>`
    )
    .join('');
  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Keystone Ecommerce services',
    itemListElement: services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: plain(s.name), url: `${SITE}/services/${s.slug}.html` })),
  })}
  </script>
${faqSchema(hubFaqs)}`;
  const { top, bottom } = shell({ activeNav: 'Services' });

  return `${head({
    title: 'Ecommerce Services for Amazon, Flipkart, Meesho & Myntra Sellers | Keystone',
    description: 'All Keystone Ecommerce services in one place: account management, ads, cataloging, A+ content, photography, accounting & GST, reinstatement and global selling.',
    canonical,
    schema,
  })}
${top}
  <main id="main" class="svc-hub">
    <section class="hero page-hero page-hero-center">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="container hero-center">
        <nav class="crumbs" aria-label="Breadcrumb" data-hero>
          <a href="index.html">Home</a><span>/</span><span aria-current="page">Services</span>
        </nav>
        <span class="eyebrow eyebrow-dark" data-hero><span class="pulse"></span>Our services</span>
        <h1 data-hero>Everything your store needs, <span class="hl">under one roof</span></h1>
        <p class="lead" data-hero>Eight specialist services, one dedicated team. Pick what you need today and add more as you grow, across every major Indian marketplace.</p>
        <div class="hero-ctas hero-ctas-center" data-hero>
          <a href="#audit" class="btn btn-primary btn-lg magnetic">Get a Free Consultation ${icon('arrow')}</a>
          <a href="#all-services" class="btn btn-ghost-light btn-lg">Browse services</a>
        </div>
      </div>
    </section>

    <section class="section services hub-services" id="all-services">
      <div class="container">
        <div class="services-grid">${cards}
        </div>
      </div>
    </section>

    <section class="section related">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">Where we work</span>
          <h2>Built for every <span class="hl">marketplace</span></h2>
          <p>Every service is adapted to the rules, fees and algorithms of each marketplace you sell on.</p>
        </div>
        <div class="rel-grid">${mps}
        </div>
      </div>
    </section>
${processSection(
  [
    { t: 'Discovery &amp; audit', d: 'We study your brand, accounts and competitors and share quick wins.' },
    { t: 'Strategy &amp; plan', d: 'A plan for each marketplace: catalog, pricing, ads and inventory.' },
    { t: 'Launch &amp; optimise', d: 'Our specialists get to work and optimise every week.' },
    { t: 'Report &amp; scale', d: 'Weekly reports and monthly reviews to grow what works.' },
  ],
  'One team, <span class="hl">one simple process</span>'
)}
${faqBlock(hubFaqs)}
${auditCta({ heading: 'Not sure which service you need?', text: "Tell us about your store and we'll recommend the right mix of services, with a free action plan within 48 hours." })}
  </main>

  ${bottom}`;
}

mkdirSync(join(ROOT, 'services'), { recursive: true });
for (const s of services) {
  writeFileSync(join(ROOT, 'services', `${s.slug}.html`), servicePage(s));
  console.log('built', `services/${s.slug}.html`);
}
writeFileSync(join(ROOT, 'services.html'), hubPage());
console.log('built services.html');
