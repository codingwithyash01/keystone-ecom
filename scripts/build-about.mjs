// Builds /about-us/ and the site-wide 404 page.
// Run:  node scripts/build-about.mjs   (or npm run build)
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { writePage, cleanLinks, SITE } from './urls.mjs';
import { ROOT, head, shell, auditCta } from './partials.mjs';
import { team } from './data/team.mjs';

const icon = (n) => `<svg><use href="#i-${n}"/></svg>`;

function centeredHero({ crumb, eyebrow, h1, lead, extra = '' }) {
  return `
    <section class="hero page-hero page-hero-center">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="container hero-center">
        <nav class="crumbs" aria-label="Breadcrumb" data-hero>
          <a href="index.html">Home</a><span>/</span><span aria-current="page">${crumb}</span>
        </nav>
        <span class="eyebrow eyebrow-dark" data-hero><span class="pulse"></span>${eyebrow}</span>
        <h1 data-hero>${h1}</h1>
        <p class="lead" data-hero>${lead}</p>${extra}
      </div>
    </section>`;
}

/* A photo slot: shows the photo when the file exists, otherwise a branded fallback. */
const photoSlot = ({ src, alt, fallback, cls = '' }) => `
            <div class="photo-slot ${cls}">
              <div class="photo-fallback" aria-hidden="true">${fallback}</div>
              <img src="${src}" alt="${alt}" loading="lazy" decoding="async" onerror="this.remove()" />
            </div>`;

function teamCard(p) {
  return `
          <article class="team-card" data-reveal>
            ${photoSlot({ src: p.photo, alt: `${p.name}, ${p.role} at Keystone Ecommerce`, fallback: `<span class="initials">${p.initials}</span>`, cls: 'team-photo' })}
            <div class="team-body">
              <span class="team-role">${p.role}</span>
              <h3>${p.name}</h3>
              <p>${p.bio}</p>
              <ul class="team-creds">${p.credentials.map((c) => `<li>${icon(c.icon)}<span>${c.text}</span></li>`).join('')}</ul>
            </div>
          </article>`;
}

function aboutPage() {
  const values = [
    { icon: 'eye', t: 'Transparency', d: 'You keep ownership of your accounts and see every change we make, with clear weekly reports.' },
    { icon: 'check', t: 'Accountability', d: 'One named manager is responsible for your account, and we agree on goals before we start.' },
    { icon: 'shield', t: 'Data protection', d: 'We access seller accounts only through Amazon\'s official permissions, with MFA and strict access rules.' },
    { icon: 'chart', t: 'Long-term growth', d: 'We focus on steady, profitable growth, not short-term tricks that put your account at risk.' },
  ];
  const trust = [
    { icon: 'account', t: 'Official access only', d: 'Sellers give us access through Seller Central\'s service provider permissions. We never ask for your password.' },
    { icon: 'shield', t: 'MFA on every account', d: 'Every team member uses a named account, strong passwords and multi-factor authentication.' },
    { icon: 'user', t: 'Need-to-know access', d: 'We request only the permissions a task needs, and remove access within 24 hours when roles change.' },
    { icon: 'finance', t: 'No buyer data stored', d: 'We do not download or keep buyer personal information, and we delete client data when an engagement ends.' },
  ];

  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Keystone Ecommerce',
    url: `${SITE}/about-us/`,
    mainEntity: {
      '@type': 'Organization',
      name: 'Keystone Ecommerce',
      url: `${SITE}/`,
      email: 'support@keystoneecommerce.in',
      telephone: '+91-8267060697',
      address: { '@type': 'PostalAddress', streetAddress: 'Shop no 2, Shri Radha Rani Garden, NH-2, Bad, Township', addressLocality: 'Mathura', addressRegion: 'Uttar Pradesh', postalCode: '281006', addressCountry: 'IN' },
      employee: team.map((p) => ({ '@type': 'Person', name: p.name, jobTitle: p.role })),
    },
  })}
  </script>`;

  const { top, bottom } = shell({ activeHref: '/about-us/' });
  return `${head({
    title: 'About Keystone Ecommerce | Marketplace Account Management Team in Mathura',
    description: 'Meet Keystone Ecommerce, a marketplace account management team in Mathura helping brands sell on Amazon, Flipkart, Meesho and Myntra. Our story, values and team.',
    canonical: `${SITE}/about-us/`,
    schema,
  })}
${top}
  <main id="main" class="about-page">
${centeredHero({
  crumb: 'About Us',
  eyebrow: 'About Keystone Ecommerce',
  h1: 'The team behind your <span class="hl">marketplace growth</span>',
  lead: 'We are a marketplace account management team based in Mathura, Uttar Pradesh, helping brands across India build, manage and grow their stores on Amazon, Flipkart, Meesho, Myntra and more.',
})}

    <!-- ================= STORY ================= -->
    <section class="section story">
      <div class="container story-grid">
        <div class="story-copy" data-reveal>
          <span class="eyebrow">Who we are</span>
          <h2>An extension of your team, <span class="hl">not just a vendor</span></h2>
          <p>Keystone Ecommerce was started to give brands one dependable team for everything that happens after a product goes online: listings, pricing, advertising, inventory, returns and account health.</p>
          <p>Many sellers juggle several freelancers, or try to learn every marketplace themselves. We bring those skills together under one roof, so a single dedicated manager looks after your stores and you can focus on your products and your customers.</p>
          <p>We work with first-time sellers launching their first product as well as established brands expanding to new marketplaces. Whatever the size of the business, we follow the same principle: clear plans, honest reporting, and careful handling of your accounts.</p>
          <div class="story-actions">
            <a href="services.html" class="btn btn-dark">Explore our services ${icon('arrow')}</a>
            <a href="contact.html" class="btn btn-ghost-dark">Talk to us</a>
          </div>
        </div>
        <div class="story-visual" data-reveal>
          ${photoSlot({
            src: '/assets/img/about/office.jpg',
            alt: 'The Keystone Ecommerce team at our Mathura office',
            fallback: `<img src="/assets/img/logo-mark.svg" alt="" width="88" height="88" /><b>Keystone Ecommerce</b><small>Mathura, Uttar Pradesh</small>`,
            cls: 'office-photo',
          })}
          <div class="story-badge">
            <span>${icon('pin')}</span>
            <div><b>Based in Mathura</b><small>Serving brands across India</small></div>
          </div>
        </div>
      </div>
    </section>

    <!-- ================= MISSION / VISION ================= -->
    <section class="section mv">
      <div class="container">
        <div class="mv-grid">
          <div class="mv-card" data-reveal>
            <span class="mv-icon">${icon('bolt')}</span>
            <h3>Our mission</h3>
            <p>To help Indian brands sell confidently online by taking the daily complexity of marketplace selling off their hands, with honest work, clear reporting and safe handling of their accounts.</p>
          </div>
          <div class="mv-card mv-dark" data-reveal>
            <span class="mv-icon">${icon('globe')}</span>
            <h3>Our vision</h3>
            <p>To be the most trusted marketplace partner for growing brands, known for transparency, accountability and results that last.</p>
          </div>
        </div>

        <div class="section-head center values-head" data-reveal>
          <span class="eyebrow">Our values</span>
          <h2>What we <span class="hl">stand for</span></h2>
        </div>
        <div class="values-grid">${values
          .map(
            (v) => `
          <div class="value-card" data-reveal>
            <span class="wp-icon">${icon(v.icon)}</span>
            <h3>${v.t}</h3>
            <p>${v.d}</p>
          </div>`
          )
          .join('')}
        </div>
      </div>
    </section>

    <!-- ================= TEAM ================= -->
    <section class="section team" id="team">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow">Our team</span>
          <h2>The people who <span class="hl">run your accounts</span></h2>
          <p>Qualified, experienced and accountable. These are the people you work with directly.</p>
        </div>
        <div class="team-grid">${team.map(teamCard).join('')}
        </div>
      </div>
    </section>

    <!-- ================= TRUST ================= -->
    <section class="section process dark trust">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow eyebrow-dark">How we protect your account</span>
          <h2>Your account and data, <span class="hl">handled safely</span></h2>
          <p>We follow Amazon's Data Protection Policy and Acceptable Use Policy in how we access and handle seller accounts.</p>
        </div>
        <div class="trust-grid">${trust
          .map(
            (t) => `
          <div class="trust-card" data-reveal>
            <span class="trust-icon">${icon(t.icon)}</span>
            <h3>${t.t}</h3>
            <p>${t.d}</p>
          </div>`
          )
          .join('')}
        </div>
      </div>
    </section>

    <!-- ================= WHERE WE WORK ================= -->
    <section class="section where">
      <div class="container where-inner" data-reveal>
        <div>
          <span class="eyebrow">Where we work</span>
          <h2>Marketplaces we <span class="hl">manage</span></h2>
          <p>Each marketplace has its own rules, fees and algorithms. We build a separate plan for every channel you sell on.</p>
        </div>
        <ul class="where-list">
          <li><a href="marketplaces/amazon.html">Amazon ${icon('arrow')}</a></li>
          <li><a href="marketplaces/flipkart.html">Flipkart ${icon('arrow')}</a></li>
          <li><a href="marketplaces/meesho.html">Meesho ${icon('arrow')}</a></li>
          <li><a href="marketplaces/myntra.html">Myntra ${icon('arrow')}</a></li>
          <li><a href="marketplaces/others.html">JioMart, Ajio, Nykaa &amp; Shopify ${icon('arrow')}</a></li>
        </ul>
      </div>
    </section>
${auditCta({ heading: 'Let\'s grow your brand together', text: "Tell us about your store and goals. We'll review your accounts and send a free, no-obligation action plan within 48 hours." })}
  </main>

  ${bottom}`;
}

function notFoundPage() {
  const { top, bottom } = shell({});
  const links = [
    { href: 'services.html', icon: 'account', t: 'Our services', d: 'Account management, ads, listings and more' },
    { href: 'marketplaces/amazon.html', icon: 'globe', t: 'Marketplaces', d: 'Amazon, Flipkart, Meesho and Myntra' },
    { href: 'blog.html', icon: 'catalog', t: 'Blog', d: 'Guides for marketplace sellers' },
    { href: 'contact.html', icon: 'chat', t: 'Contact us', d: 'Talk to our team directly' },
  ];
  return `${head({
    title: 'Page not found | Keystone Ecommerce',
    description: 'The page you are looking for could not be found. Explore Keystone Ecommerce services, marketplaces and guides.',
    canonical: `${SITE}/404.html`,
    schema: '  <meta name="robots" content="noindex, follow" />',
  })}
${top}
  <main id="main" class="nf-page">
    <section class="hero nf-hero">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="container nf-inner">
        <div class="nf-code" aria-hidden="true">
          <span>4</span>
          <span class="nf-box"><i></i>${icon('search')}</span>
          <span>4</span>
        </div>
        <span class="eyebrow eyebrow-dark" data-hero>Error 404</span>
        <h1 data-hero>This page is <span class="hl">out of stock</span></h1>
        <p class="lead" data-hero>The page you are looking for may have moved or no longer exists. Let's get you back on track.</p>
        <div class="hero-ctas hero-ctas-center" data-hero>
          <a href="index.html" class="btn btn-primary btn-lg magnetic">Back to home ${icon('arrow')}</a>
          <a href="contact.html" class="btn btn-ghost-light btn-lg">Contact us</a>
        </div>
        <div class="nf-links" data-hero>${links
          .map(
            (l) => `
          <a href="${l.href}" class="nf-link"><span>${icon(l.icon)}</span><b>${l.t}</b><small>${l.d}</small></a>`
          )
          .join('')}
        </div>
      </div>
    </section>
  </main>

  ${bottom}`;
}

writePage('about.html', aboutPage());
console.log('built /about-us/');

// 404 lives at the site root as /404.html (the file static hosts serve for missing pages)
writeFileSync(join(ROOT, '404.html'), cleanLinks(notFoundPage(), '404.html'));
console.log('built /404.html');
