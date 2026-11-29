// Builds /packages/
// Run:  node scripts/build-packages.mjs   (or npm run build)
import { writePage, SITE } from './urls.mjs';
import { head, shell, auditCta, faqBlock, faqSchema } from './partials.mjs';
import { packages, compare, PHOTO_PRICE } from './data/packages.mjs';

const icon = (n) => `<svg><use href="#i-${n}"/></svg>`;
const inr = (n) => '₹' + n.toLocaleString('en-IN');
const plain = (s) => s.replace(/&amp;/g, '&');

const faqs = [
  { q: 'Are these the final prices?', a: `They are starting prices. Basic starts at ${inr(2999)} per month and Premium at ${inr(3999)} per month. The final price depends on your catalog size, number of marketplaces and any add-ons, and we confirm it in writing before you start.` },
  { q: 'Is the product photoshoot included?', a: `No. Product photography is charged separately at ${inr(PHOTO_PRICE)} per edited image, on both packages. You only pay for the images you need.` },
  { q: 'Is the advertising budget included?', a: 'No. Your ad budget is paid directly to the marketplace (for example Amazon or Flipkart). Our package covers setting up and managing the campaigns.' },
  { q: 'What counts as a listing?', a: 'One listing is one product (one ASIN, FSN or catalog entry) created or fully rebuilt by our team. Basic includes up to 20 per month; Premium has no limit on any platform.' },
  { q: 'Can I switch from Basic to Premium later?', a: 'Yes. You can upgrade at the start of any billing month, and your team stays the same.' },
  { q: 'What if I have a very large catalog?', a: 'For large catalogs or many brands, we offer a custom plan. Contact us with your catalog size and marketplaces and we will send a quote.' },
];

function card(p) {
  return `
          <article class="price-card${p.popular ? ' popular' : ''}" data-reveal>
            ${p.popular ? '<span class="pc-badge">Most popular</span>' : ''}
            <h2 class="pc-name">${p.name}</h2>
            <p class="pc-tag">${p.tagline}</p>
            <div class="pc-price"><small>Starts at</small><strong>${inr(p.price)}</strong><span>/ month</span></div>
            <a href="#audit" class="btn ${p.popular ? 'btn-primary' : 'btn-dark'} btn-block magnetic" data-plan="${p.name}">${p.cta} ${icon('arrow')}</a>
            <ul class="pc-list">${p.highlights.map((h) => `<li>${icon('check')}<span>${h}</span></li>`).join('')}</ul>
            <p class="pc-addon">${icon('camera')} Photoshoot: ${inr(PHOTO_PRICE)} per image, extra</p>
          </article>`;
}

function cell(v) {
  if (v === true) return `<span class="yes" aria-label="Included">${icon('check')}</span>`;
  if (v === false) return `<span class="no" aria-label="Not included">${icon('x')}</span>`;
  return v;
}

function compareTable() {
  const rows = compare
    .map((r) =>
      r.group
        ? `<tr class="cmp-group"><th colspan="3" scope="colgroup">${r.group}</th></tr>`
        : `<tr><th scope="row">${r.f}</th><td>${cell(r.basic)}</td><td class="cmp-prem">${cell(r.premium)}</td></tr>`
    )
    .join('\n              ');
  return `
    <section class="section compare-section" id="compare">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow">Compare plans</span>
          <h2>Everything in each <span class="hl">package</span></h2>
        </div>
        <div class="cmp-wrap" data-reveal>
          <table class="cmp">
            <thead>
              <tr><th scope="col"><span class="sr-only">Feature</span></th><th scope="col">Basic<small>${inr(2999)}/mo</small></th><th scope="col" class="cmp-prem">Premium<small>${inr(3999)}/mo</small></th></tr>
            </thead>
            <tbody>
              ${rows}
            </tbody>
          </table>
        </div>
      </div>
    </section>`;
}

function estimator() {
  return `
    <section class="section estimator" id="estimate">
      <div class="container est-grid">
        <div class="est-copy" data-reveal>
          <span class="eyebrow">Cost estimator</span>
          <h2>Estimate your <span class="hl">monthly cost</span></h2>
          <p>Pick a package and add the number of product photos you need. This gives you a starting estimate; we confirm the final quote in writing before you begin.</p>
          <ul class="checks">
            <li>${icon('check')}No setup fee</li>
            <li>${icon('check')}Photos charged only for what you need</li>
            <li>${icon('check')}Ad budget paid directly to the marketplace</li>
          </ul>
        </div>
        <form class="est" data-reveal onsubmit="return false" aria-label="Package cost estimator" data-photo="${PHOTO_PRICE}">
          <fieldset class="est-plans">
            <legend>Package</legend>
            ${packages.map((p, i) => `<label><input type="radio" name="plan" value="${p.price}" data-name="${p.name}"${i === 1 ? ' checked' : ''} /><span><b>${p.name}</b><small>${inr(p.price)}/month</small></span></label>`).join('\n            ')}
          </fieldset>
          <label class="est-range">Product photos this month <output id="est-photos-out">20</output>
            <input type="range" id="est-photos" min="0" max="300" step="5" value="20" />
          </label>
          <div class="est-out">
            <div><small>Package</small><strong id="est-plan">${inr(3999)}</strong></div>
            <div><small>Photos (<span id="est-photos-n">20</span> × ${inr(PHOTO_PRICE)})</small><strong id="est-photo">${inr(20 * PHOTO_PRICE)}</strong></div>
            <div class="est-total"><small>Estimated total this month</small><strong id="est-total">${inr(3999 + 20 * PHOTO_PRICE)}</strong></div>
          </div>
          <p class="calc-note">Starting prices. Taxes as applicable. Final quote depends on catalog size and marketplaces.</p>
        </form>
      </div>
    </section>`;
}

function page() {
  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Marketplace account management packages',
    provider: { '@type': 'ProfessionalService', name: 'Keystone Ecommerce', url: `${SITE}/` },
    areaServed: 'IN',
    url: `${SITE}/packages/`,
    offers: packages.map((p) => ({
      '@type': 'Offer',
      name: `${p.name} package`,
      description: p.highlights.map(plain).join('; '),
      priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'INR', unitText: 'MONTH', referenceQuantity: { '@type': 'QuantitativeValue', value: 1, unitCode: 'MON' } },
    })),
  })}
  </script>
${faqSchema(faqs)}`;

  const { top, bottom } = shell({ activeHref: '/packages/' });
  return `${head({
    title: 'Packages & Pricing | Amazon, Flipkart & Meesho Account Management | Keystone',
    description: `Simple monthly packages for marketplace account management. Basic from ${inr(2999)}/month, Premium from ${inr(3999)}/month with unlimited listings and a priority manager.`,
    canonical: `${SITE}/packages/`,
    schema,
  })}
${top}
  <main id="main" class="pricing-page">
    <section class="hero page-hero page-hero-center">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2"></div>
      </div>
      <div class="container hero-center">
        <nav class="crumbs" aria-label="Breadcrumb" data-hero>
          <a href="index.html">Home</a><span>/</span><span aria-current="page">Packages</span>
        </nav>
        <span class="eyebrow eyebrow-dark" data-hero><span class="pulse"></span>Packages &amp; pricing</span>
        <h1 data-hero>Simple, transparent <span class="hl">monthly pricing</span></h1>
        <p class="lead" data-hero>Two clear packages with no setup fee. Pick what fits your store today, and upgrade whenever you're ready to grow faster.</p>
      </div>
    </section>

    <section class="section pricing">
      <div class="container">
        <div class="price-grid">${packages.map(card).join('')}
          <article class="price-card custom" data-reveal>
            <h2 class="pc-name">Custom</h2>
            <p class="pc-tag">For large catalogs, multiple brands or a mix of services.</p>
            <div class="pc-price"><small>Pricing</small><strong>On quote</strong></div>
            <a href="contact.html" class="btn btn-ghost-dark btn-block">Get a quote ${icon('arrow')}</a>
            <ul class="pc-list">
              <li>${icon('check')}<span>Everything in Premium</span></li>
              <li>${icon('check')}<span>Multiple brands or seller accounts</span></li>
              <li>${icon('check')}<span>Accounting &amp; GST reconciliation</span></li>
              <li>${icon('check')}<span>Brand Registry &amp; global selling support</span></li>
              <li>${icon('check')}<span>Tailored reporting for your team</span></li>
            </ul>
          </article>
        </div>
        <p class="price-note" data-reveal>All prices are starting prices per month. Taxes as applicable. Ad budgets are paid directly to the marketplace. Product photoshoot charged separately at ${inr(PHOTO_PRICE)} per image.</p>
      </div>
    </section>
${compareTable()}
    <section class="section addons">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">Add-ons</span>
          <h2>Only pay for <span class="hl">what you need</span></h2>
        </div>
        <div class="addon-grid">
          <div class="addon" data-reveal>
            <span class="addon-icon">${icon('camera')}</span>
            <div><h3>Product photography</h3><p>White-background, lifestyle and detail shots that meet marketplace image rules.</p></div>
            <strong>${inr(PHOTO_PRICE)}<small>/ image</small></strong>
          </div>
          <div class="addon" data-reveal>
            <span class="addon-icon">${icon('ads')}</span>
            <div><h3>Advertising budget</h3><p>Paid directly to the marketplace. We plan and manage how it is spent.</p></div>
            <strong>Your budget</strong>
          </div>
          <div class="addon" data-reveal>
            <span class="addon-icon">${icon('finance')}</span>
            <div><h3>Accounting &amp; GST</h3><p>Settlement reconciliation, GST returns and channel-wise P&amp;L reports.</p></div>
            <strong>On quote</strong>
          </div>
          <div class="addon" data-reveal>
            <span class="addon-icon">${icon('shield')}</span>
            <div><h3>Account reinstatement</h3><p>Suspension investigation, Plan of Action and appeal support.</p></div>
            <strong>On quote</strong>
          </div>
        </div>
      </div>
    </section>
${estimator()}
${faqBlock(faqs, 'Have a question about pricing? Message us on WhatsApp and we will reply quickly.')}
${auditCta({ heading: 'Not sure which package fits?', text: "Share a few details about your store and we'll recommend the right package, with a free action plan within 48 hours." })}
  </main>

  ${bottom}`;
}

writePage('packages.html', page());
console.log('built /packages/');
