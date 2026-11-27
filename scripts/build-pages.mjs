// Builds root-level pages: contact.html and blog.html
// Run:  node scripts/build-pages.mjs
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, head, shell, faqBlock, faqSchema, auditCta } from './partials.mjs';
import { posts, categories } from './data/posts.mjs';

const SITE = 'https://keystoneecommerce.in';
const icon = (n) => `<svg><use href="#i-${n}"/></svg>`;

const CONTACT = {
  phone: '+91 82670 60697',
  phoneHref: 'tel:+918267060697',
  wa: 'https://wa.me/918267060697?text=' + encodeURIComponent("Hi Keystone, I'd like to talk about growing my store."),
  email: 'info.keystone.ecom@gmail.com',
  address: 'Shop no 2, Shri Radha Rani Garden, NH-2, Bad, Township, Mathura 281006',
  mapsQuery: encodeURIComponent('Shri Radha Rani Garden, NH-2, Bad, Mathura, Uttar Pradesh 281006'),
  // PLACEHOLDER: confirm real business hours
  hours: 'Mon – Sat, 10 AM – 7 PM IST',
};

const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

function pageHero({ crumb, eyebrow, h1, lead, extra = '' }) {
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

/* =========================================================
   CONTACT
   ========================================================= */
const contactFaqs = [
  { q: 'How quickly will you reply?', a: 'We reply to every message within 24 hours on working days. WhatsApp messages usually get a faster response.' },
  { q: 'Is the first consultation really free?', a: 'Yes. The first call and the account audit are free, with no obligation. You get an honest view of what is working and what is not.' },
  { q: 'What should I keep ready before the call?', a: 'Your brand name, the marketplaces you sell on (or plan to), rough monthly sales and your main challenges. If you already sell, store links help us prepare.' },
  { q: 'Can I meet your team in person?', a: 'Yes. You are welcome to visit our Mathura office. Message us first so we can make sure the right people are there to meet you.' },
  { q: 'Do you work with sellers outside Mathura?', a: 'Absolutely. We work with brands across India. Almost everything happens online, with calls, WhatsApp and shared reports.' },
];

function contactPage() {
  const { top, bottom } = shell({ activeHref: 'contact.html' });
  const services = ['Account management', 'Ads &amp; PPC', 'Cataloging &amp; listings', 'A+ content &amp; design', 'Product photography', 'Accounting &amp; GST', 'Account reinstatement', 'New marketplace setup', 'Something else'];
  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Keystone Ecommerce',
    url: `${SITE}/contact.html`,
    mainEntity: {
      '@type': 'ProfessionalService',
      name: 'Keystone Ecommerce',
      telephone: '+91-8267060697',
      email: CONTACT.email,
      address: { '@type': 'PostalAddress', streetAddress: 'Shop no 2, Shri Radha Rani Garden, NH-2, Bad, Township', addressLocality: 'Mathura', addressRegion: 'Uttar Pradesh', postalCode: '281006', addressCountry: 'IN' },
    },
  })}
  </script>
${faqSchema(contactFaqs)}`;

  return `${head({
    title: 'Contact Keystone Ecommerce | Talk to a Marketplace Expert',
    description: 'Contact Keystone Ecommerce for Amazon, Flipkart, Meesho and Myntra account management. Call, WhatsApp or send a message. We reply within 24 hours.',
    canonical: `${SITE}/contact.html`,
    schema,
  })}
${top}
  <main id="main" class="contact-page">
${pageHero({
  crumb: 'Contact',
  eyebrow: 'Contact us',
  h1: "Let's grow your store, <span class=\"hl\">together</span>",
  lead: "Tell us about your brand and where you sell. A marketplace expert will get back to you within 24 hours, with honest advice and no obligation.",
  extra: `
        <div class="quick-actions" data-hero>
          <a href="${CONTACT.phoneHref}" class="qa"><span>${icon('phone')}</span>Call us</a>
          <a href="${CONTACT.wa}" target="_blank" rel="noopener" class="qa qa-wa"><span>${icon('whatsapp')}</span>WhatsApp</a>
          <a href="mailto:${CONTACT.email}" class="qa"><span>${icon('mail')}</span>Email</a>
        </div>`,
})}

    <!-- ================= FORM + INFO ================= -->
    <section class="contact-main">
      <div class="container contact-grid">
        <form class="audit-form contact-form" data-reveal novalidate aria-labelledby="cf-title" data-success="Thanks for reaching out! A Keystone expert will get back to you within 24 hours.">
          <div class="cf-head">
            <h2 id="cf-title">Send us a message</h2>
            <p>We'll respond within 24 hours.</p>
          </div>
          <div class="f-row">
            <label>Full name<input type="text" name="name" required autocomplete="name" /></label>
            <label>Phone / WhatsApp<input type="tel" name="phone" required autocomplete="tel" pattern="[0-9+\\s-]{10,15}" /></label>
          </div>
          <div class="f-row">
            <label>Email address<input type="email" name="email" required autocomplete="email" /></label>
            <label>Brand or company<input type="text" name="brand" autocomplete="organization" /></label>
          </div>
          <label>What do you need help with?
            <select name="service">
              <option value="">Choose a service</option>
              ${services.map((s) => `<option>${s}</option>`).join('\n              ')}
            </select>
          </label>
          <fieldset>
            <legend>Where do you sell?</legend>
            <div class="pills">
              ${['Amazon', 'Flipkart', 'Meesho', 'Myntra', 'Other', 'Not selling yet'].map((m) => `<label><input type="checkbox" name="mp" value="${m}" /><span>${m}</span></label>`).join('\n              ')}
            </div>
          </fieldset>
          <label>Your message<textarea name="message" rows="5" placeholder="Tell us about your products, current sales and what you'd like to improve."></textarea></label>
          <button type="submit" class="btn btn-primary btn-lg btn-block magnetic">Send Message ${icon('arrow')}</button>
          <p class="cf-note">By sending this form you agree to be contacted by Keystone about your enquiry. We never share your details.</p>
          <p class="form-msg" role="status" aria-live="polite"></p>
        </form>

        <aside class="contact-aside" data-reveal>
          <div class="ca-card">
            <div class="ca-head">
              <img src="assets/img/logo-mark.svg" alt="" width="44" height="44" />
              <div><b>Keystone Ecommerce</b><small>Head office · Mathura</small></div>
            </div>
            <h3 class="ca-label">Quick info</h3>
            <ul class="ca-info">
              <li><span>${icon('clock')}</span><div><small>Business hours</small><b>${CONTACT.hours}</b></div></li>
              <li><span>${icon('bolt')}</span><div><small>Response time</small><b>Within 24 hours</b></div></li>
              <li><span>${icon('whatsapp')}</span><div><small>WhatsApp support</small><b>Available for all clients</b></div></li>
            </ul>
            <h3 class="ca-label">Reach us directly</h3>
            <ul class="ca-direct">
              <li><a href="${CONTACT.phoneHref}">${icon('phone')}${CONTACT.phone}</a></li>
              <li><a href="mailto:${CONTACT.email}">${icon('mail')}${CONTACT.email}</a></li>
              <li><span class="ca-addr">${icon('pin')}${CONTACT.address}</span></li>
            </ul>
            <div class="socials">
              <a href="https://www.instagram.com/keystone_e_commerce" target="_blank" rel="noopener" aria-label="Instagram">${icon('insta')}</a>
              <a href="https://www.linkedin.com/in/keystone-e-commerce-499b39405" target="_blank" rel="noopener" aria-label="LinkedIn">${icon('linkedin')}</a>
              <a href="${CONTACT.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon('whatsapp')}</a>
            </div>
          </div>
          <div class="ca-promise">
            <span>${icon('shield')}</span>
            <p><b>Free audit, no obligation.</b> Your accounts stay yours, always.</p>
          </div>
        </aside>
      </div>
    </section>

    <!-- ================= WAYS TO REACH ================= -->
    <section class="section ways">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow">Ways to reach us</span>
          <h2>Pick whatever is <span class="hl">easiest for you</span></h2>
        </div>
        <div class="ways-grid">
          <a class="way" href="${CONTACT.phoneHref}" data-reveal data-tilt>
            <span class="way-icon">${icon('phone')}</span>
            <h3>Call us</h3>
            <p>Talk to a marketplace expert about your store right now.</p>
            <span class="way-cta">${CONTACT.phone} ${icon('arrow')}</span>
          </a>
          <a class="way way-wa" href="${CONTACT.wa}" target="_blank" rel="noopener" data-reveal data-tilt>
            <span class="way-icon">${icon('whatsapp')}</span>
            <h3>WhatsApp</h3>
            <p>Send a message any time. Share screenshots and store links easily.</p>
            <span class="way-cta">Start a chat ${icon('arrow')}</span>
          </a>
          <a class="way" href="mailto:${CONTACT.email}" data-reveal data-tilt>
            <span class="way-icon">${icon('mail')}</span>
            <h3>Email</h3>
            <p>Best for detailed questions, documents and partnership enquiries.</p>
            <span class="way-cta">Write to us ${icon('arrow')}</span>
          </a>
          <a class="way" href="https://www.google.com/maps/search/?api=1&amp;query=${CONTACT.mapsQuery}" target="_blank" rel="noopener" data-reveal data-tilt>
            <span class="way-icon">${icon('pin')}</span>
            <h3>Visit our office</h3>
            <p>Meet the team in Mathura. Message us first so we're ready for you.</p>
            <span class="way-cta">Get directions ${icon('arrow')}</span>
          </a>
        </div>
      </div>
    </section>

    <!-- ================= MAP ================= -->
    <section class="section office">
      <div class="container office-grid">
        <div class="office-copy" data-reveal>
          <span class="eyebrow">Our office</span>
          <h2>Where to <span class="hl">find us</span></h2>
          <div class="office-card">
            <span class="oc-tag">Head office</span>
            <p class="oc-addr">${CONTACT.address}</p>
            <ul class="ca-direct dark-text">
              <li><a href="${CONTACT.phoneHref}">${icon('phone')}${CONTACT.phone}</a></li>
              <li><a href="mailto:${CONTACT.email}">${icon('mail')}${CONTACT.email}</a></li>
            </ul>
            <a class="btn btn-dark" href="https://www.google.com/maps/search/?api=1&amp;query=${CONTACT.mapsQuery}" target="_blank" rel="noopener">Open in Google Maps ${icon('arrow')}</a>
          </div>
        </div>
        <div class="map-wrap" data-reveal>
          <iframe title="Keystone Ecommerce office location on Google Maps" src="https://maps.google.com/maps?q=${CONTACT.mapsQuery}&amp;z=15&amp;output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </section>
${faqBlock(contactFaqs, 'Still unsure about something? Ask us on WhatsApp and we will answer straight away.')}
  </main>

  ${bottom}`;
}

/* =========================================================
   BLOG
   ========================================================= */
function cover(p, big = false) {
  const c = categories[p.cat];
  return `<div class="cover${big ? ' cover-lg' : ''}" style="--c:${c.color}" aria-hidden="true">
              <span class="cover-grid"></span>
              <span class="cover-icon">${icon(c.icon)}</span>
              <span class="cover-word">${c.name}</span>
            </div>`;
}

function postCard(p) {
  const c = categories[p.cat];
  return `
          <article class="post-card" data-cat="${p.cat}" data-text="${(p.title + ' ' + p.excerpt).toLowerCase().replace(/"/g, '')}">
            <a href="blog/${p.slug}.html" class="post-media" tabindex="-1" aria-hidden="true">
              ${cover(p)}
            </a>
            <div class="post-body">
              <div class="post-meta"><span class="chip" style="--c:${c.color}">${c.name}</span><time datetime="${p.date}">${fmtDate(p.date)}</time><span>${p.read} min read</span></div>
              <h3><a href="blog/${p.slug}.html">${p.title}</a></h3>
              <p>${p.excerpt}</p>
              <div class="post-foot">
                <span class="author"><span class="author-av">K</span>Keystone Team</span>
                <a href="blog/${p.slug}.html" class="read-more" aria-label="Read more: ${p.title.replace(/"/g, '')}">Read more ${icon('arrow')}</a>
              </div>
            </div>
          </article>`;
}

function blogPage() {
  const { top, bottom } = shell({ activeHref: 'blog.html' });
  const [featured, ...rest] = posts;
  const fc = categories[featured.cat];
  const counts = Object.fromEntries(Object.keys(categories).map((k) => [k, posts.filter((p) => p.cat === k).length]));
  const usedCats = Object.keys(categories).filter((k) => counts[k] > 0);

  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'Keystone Ecommerce Blog',
    url: `${SITE}/blog.html`,
    publisher: { '@type': 'Organization', name: 'Keystone Ecommerce' },
    blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, datePublished: p.date, url: `${SITE}/blog/${p.slug}.html`, author: { '@type': 'Organization', name: 'Keystone Ecommerce' } })),
  })}
  </script>`;

  return `${head({
    title: 'Blog | Marketplace Selling Tips for Amazon, Flipkart & Meesho | Keystone',
    description: 'Practical guides for Indian marketplace sellers: Amazon, Flipkart, Meesho and Myntra growth, ads, listings, GST and account health, from the Keystone Ecommerce team.',
    canonical: `${SITE}/blog.html`,
    schema,
  })}
${top}
  <main id="main" class="blog-page">
${pageHero({
  crumb: 'Blog',
  eyebrow: 'Keystone blog',
  h1: 'Insights to help you <span class="hl">sell smarter</span>',
  lead: 'Practical, no-fluff guides on growing your store on Amazon, Flipkart, Meesho and Myntra, written by the team that manages them every day.',
  extra: `
        <form class="blog-search" role="search" data-hero onsubmit="return false">
          <label for="blog-q" class="sr-only">Search articles</label>
          <svg aria-hidden="true"><use href="#i-search"/></svg>
          <input id="blog-q" type="search" placeholder="Search articles, e.g. Flipkart ads" autocomplete="off" />
          <kbd aria-hidden="true">/</kbd>
        </form>`,
})}

    <section class="section blog-main">
      <div class="container">

        <!-- Featured post -->
        <article class="featured-post" data-reveal data-cat="${featured.cat}" data-text="${(featured.title + ' ' + featured.excerpt).toLowerCase().replace(/"/g, '')}">
          <a href="blog/${featured.slug}.html" class="featured-media" tabindex="-1" aria-hidden="true">
            ${cover(featured, true)}
          </a>
          <div class="featured-body">
            <span class="eyebrow">Featured article</span>
            <div class="post-meta"><span class="chip" style="--c:${fc.color}">${fc.name}</span><time datetime="${featured.date}">${fmtDate(featured.date)}</time><span>${featured.read} min read</span></div>
            <h2><a href="blog/${featured.slug}.html">${featured.title}</a></h2>
            <p>${featured.excerpt}</p>
            <div class="post-foot">
              <span class="author"><span class="author-av">K</span>Keystone Team</span>
              <a href="blog/${featured.slug}.html" class="btn btn-primary">Read article ${icon('arrow')}</a>
            </div>
          </div>
        </article>

        <div class="blog-layout">
          <div class="blog-feed">
            <div class="filter-bar" role="toolbar" aria-label="Filter by category" data-reveal>
              <button class="fchip is-active" data-cat="all" aria-pressed="true">All <em>${posts.length}</em></button>
              ${usedCats.map((k) => `<button class="fchip" data-cat="${k}" aria-pressed="false" style="--c:${categories[k].color}">${categories[k].name} <em>${counts[k]}</em></button>`).join('\n              ')}
            </div>
            <p class="feed-status" role="status" aria-live="polite"></p>
            <div class="post-grid">${rest.map(postCard).join('')}
            </div>
            <div class="feed-empty" hidden>
              <span>${icon('search')}</span>
              <h3>No articles found</h3>
              <p>Try another word, or browse all categories.</p>
              <button class="btn btn-dark" data-reset>Show all articles</button>
            </div>
            <nav class="pager" aria-label="Blog pages" hidden></nav>
          </div>

          <aside class="blog-side">
            <div class="side-card" data-reveal>
              <h3>Categories</h3>
              <ul class="side-cats">
                ${usedCats.map((k) => `<li><button data-cat="${k}" style="--c:${categories[k].color}"><span class="dot"></span>${categories[k].name}<em>${counts[k]}</em></button></li>`).join('\n                ')}
              </ul>
            </div>
            <div class="side-card" data-reveal>
              <h3>Recent posts</h3>
              <ul class="side-recent">
                ${posts.slice(0, 5).map((p) => `<li><a href="blog/${p.slug}.html"><span class="sr-thumb" style="--c:${categories[p.cat].color}">${icon(categories[p.cat].icon)}</span><span><b>${p.title}</b><time datetime="${p.date}">${fmtDate(p.date)}</time></span></a></li>`).join('\n                ')}
              </ul>
            </div>
            <div class="side-card" data-reveal>
              <h3>Our services</h3>
              <ul class="side-links">
                <li><a href="services/account-management.html">Account Management ${icon('arrow')}</a></li>
                <li><a href="services/advertising.html">Ads &amp; PPC ${icon('arrow')}</a></li>
                <li><a href="services/cataloging.html">Cataloging &amp; Listing ${icon('arrow')}</a></li>
                <li><a href="services/a-plus-content.html">A+ Content &amp; Design ${icon('arrow')}</a></li>
                <li><a href="services/accounting-gst.html">Accounting &amp; GST ${icon('arrow')}</a></li>
              </ul>
            </div>
            <div class="side-cta" data-reveal>
              <span class="eyebrow eyebrow-dark">Free audit</span>
              <h3>Want us to look at your store?</h3>
              <p>Get a free review of your listings, ads and account health.</p>
              <a href="#audit" class="btn btn-primary btn-block">Get Free Audit ${icon('arrow')}</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
${auditCta({ heading: 'Rather have experts run your store?', text: "Reading is a great start. If you'd like a team to handle it for you, share a few details and we'll send a free action plan within 48 hours." })}
  </main>

  ${bottom}`;
}

writeFileSync(join(ROOT, 'contact.html'), contactPage());
console.log('built contact.html');
writeFileSync(join(ROOT, 'blog.html'), blogPage());
console.log('built blog.html');
