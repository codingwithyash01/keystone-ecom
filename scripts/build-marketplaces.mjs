// Builds /marketplaces/*.html from the data below.
// Run:  node scripts/build-marketplaces.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, head, shell, auditCta, faqBlock, faqSchema } from './partials.mjs';

const SITE = 'https://keystoneecommerce.in';
const PREFIX = '../';

const marketplaces = [
  {
    slug: 'amazon',
    name: 'Amazon',
    color: '#FF9900',
    title: 'Amazon Seller Account Management Services in India | Keystone Ecommerce',
    description: 'Keystone manages your Amazon India store end to end: Seller Central setup, Brand Registry, SEO listings, A+ content, Sponsored Ads, FBA and account health.',
    eyebrow: 'Amazon account management',
    h1: 'Amazon account management that <span class="hl">grows profit</span>, not just sales',
    lead: 'From Seller Central setup and Brand Registry to listings, A+ content, Sponsored Ads and FBA, Keystone runs your Amazon India store end to end, with a dedicated manager and weekly reports.',
    managed: ['Seller Central &amp; account health', 'SEO listings &amp; A+ content', 'Sponsored Ads campaigns', 'FBA &amp; inventory planning', 'Brand Registry &amp; protection', 'Reports, claims &amp; reimbursements'],
    whyTitle: 'Why brands <span class="hl">sell on Amazon</span>',
    why: [
      { icon: 'user', t: 'High-intent shoppers', d: 'Customers come to Amazon ready to buy, so strong listings and ads turn into orders faster.' },
      { icon: 'bolt', t: 'Prime &amp; FBA advantage', d: 'FBA products can carry the Prime badge and faster delivery promises, which lifts conversion.' },
      { icon: 'shield', t: 'Brand Registry tools', d: 'Unlock A+ content, a Brand Store, Sponsored Brands and protection against listing hijackers.' },
      { icon: 'globe', t: 'Global Selling', d: 'Take your best sellers to Amazon US, UK, UAE and more, all from your Indian business.' },
    ],
    services: [
      { icon: 'account', t: 'Account setup &amp; onboarding', d: 'Seller Central registration, tax and bank setup, category approvals and shipping settings.' },
      { icon: 'catalog', t: 'Listing optimisation', d: 'Keyword-researched titles, bullets, descriptions and backend search terms that rank.' },
      { icon: 'design', t: 'A+ content &amp; Brand Store', d: 'Premium A+ modules, a branded storefront and infographic images that convert.' },
      { icon: 'ads', t: 'Sponsored Ads management', d: 'Sponsored Products, Brands and Display campaigns, managed against a target ACoS.' },
      { icon: 'chart', t: 'FBA &amp; inventory planning', d: 'Shipment creation, stock forecasting and sale-event planning so you never run dry.' },
      { icon: 'shield', t: 'Account health &amp; reinstatement', d: 'Daily health monitoring, policy fixes and Plans of Action if anything goes wrong.' },
    ],
    problems: [
      { p: 'Listings are live, but sales are not', f: 'We rebuild titles, bullets and backend keywords around real search terms, fix images and support launches with targeted ads.' },
      { p: 'Ad spend keeps rising, profit keeps falling', f: 'We restructure campaigns, cut wasted search terms and set bids by target ACoS, so every rupee has a job.' },
      { p: 'Account health warnings or a suspension', f: 'We find the root cause, fix the policy issue and draft a clear Plan of Action to get you reinstated.' },
      { p: 'Hijackers and sellers undercutting you', f: 'With Brand Registry we report violations, protect your listings and help you hold the Buy Box.' },
    ],
    roadmap: [
      { w: 'Days 1–15', t: 'Audit &amp; setup', d: 'Account health check, competitor and keyword research, catalog error fixes.' },
      { w: 'Days 15–30', t: 'Listing rebuild', d: 'SEO content, new images and A+ content go live on your top products.' },
      { w: 'Days 30–60', t: 'Ads &amp; launch', d: 'Sponsored Products and Brands campaigns, coupons and deals start driving traffic.' },
      { w: 'Days 60–90', t: 'Optimise &amp; scale', d: 'Bid by ACoS, expand the catalog and plan FBA stock for the next sale event.' },
    ],
    faqs: [
      { q: 'Do I need a trademark for Amazon Brand Registry?', a: 'Yes. Brand Registry needs a registered trademark or, in many cases, a pending trademark application. We guide you through the process and enrol your brand once you are eligible.' },
      { q: 'Should I use FBA or Easy Ship?', a: 'It depends on your product size, margins and order volume. FBA usually helps conversion through Prime eligibility, while Easy Ship and Self Ship give you more control. We model the costs for your catalog and recommend the right mix.' },
      { q: 'What ACoS should I target?', a: 'There is no single right number. It depends on your margin and whether a product is launching or established. We set a target ACoS per product, worked out from your break-even margin.' },
      { q: 'Can you help if my Amazon account is suspended?', a: 'Yes. We review the suspension notice and your account history, fix the underlying issue and write a Plan of Action for Amazon to review.' },
      { q: 'Will I keep access to my Seller Central account?', a: 'Always. We work through user permissions you grant in Seller Central. You keep full ownership and can remove our access at any time.' },
    ],
  },
  {
    slug: 'flipkart',
    name: 'Flipkart',
    color: '#2874F0',
    title: 'Flipkart Seller Account Management Services | Keystone Ecommerce',
    description: 'Flipkart Seller Hub management by Keystone: onboarding, listing quality, pricing, Flipkart Ads, Big Billion Days planning, returns and SPF claims.',
    eyebrow: 'Flipkart account management',
    h1: 'Flipkart selling, ready for <span class="hl">Big Billion Days</span> and every day after',
    lead: 'We manage your Flipkart Seller Hub end to end: onboarding, listing quality, pricing, Flipkart Ads, returns and claims, so your store climbs search and stays healthy.',
    managed: ['Seller Hub onboarding &amp; brand approval', 'Listing quality &amp; catalog fixes', 'Flipkart Ads campaigns', 'Pricing &amp; sale-event planning', 'Returns, claims &amp; SPF', 'Seller tier &amp; ratings'],
    whyTitle: 'Why brands <span class="hl">sell on Flipkart</span>',
    why: [
      { icon: 'user', t: 'Reach beyond the metros', d: 'Flipkart is strong in tier-2 and tier-3 cities, opening demand far outside the big cities.' },
      { icon: 'bolt', t: 'Huge sale events', d: 'Big Billion Days and other sales can bring months of orders in a few days, if you are prepared.' },
      { icon: 'chart', t: 'Assured &amp; fulfilment options', d: 'Fulfilment programmes that add trust badges and faster delivery to your listings.' },
      { icon: 'ads', t: 'Built-in ads platform', d: 'Product and brand ads to push new products to the top of search results.' },
    ],
    services: [
      { icon: 'account', t: 'Seller onboarding', d: 'Seller Hub registration, documents, brand approval and category access.' },
      { icon: 'catalog', t: 'Catalog &amp; listing quality', d: 'Complete attributes, sharp content and images that meet Flipkart quality checks.' },
      { icon: 'ads', t: 'Flipkart Ads', d: 'Product listing campaigns built by product, with wasted spend cut every week.' },
      { icon: 'chart', t: 'Pricing &amp; sale events', d: 'Competitive pricing, deal nominations and stock planning for Big Billion Days.' },
      { icon: 'camera', t: 'Images &amp; content', d: 'Product photography and infographics that stand out in crowded categories.' },
      { icon: 'finance', t: 'Returns, claims &amp; reconciliation', d: 'Settlement checks order by order, with SPF and other claims raised for losses.' },
    ],
    problems: [
      { p: 'Low listing quality, low visibility', f: 'We complete attributes, fix images and rewrite content so listings meet Flipkart quality standards and rank better.' },
      { p: 'High returns and RTO', f: 'We tighten size charts, descriptions and packaging, and dispute wrong returns through claims.' },
      { p: 'Missing out on sale events', f: 'We plan stock, pricing and deal nominations weeks ahead, then manage ads during the event.' },
      { p: 'Settlements that do not add up', f: 'We reconcile payments order by order and raise SPF and other claims for every eligible loss.' },
    ],
    roadmap: [
      { w: 'Days 1–15', t: 'Audit &amp; onboarding', d: 'Account and seller-tier review, brand approval, catalog health check.' },
      { w: 'Days 15–30', t: 'Catalog rebuild', d: 'Listing quality fixes, new content and images on your key products.' },
      { w: 'Days 30–60', t: 'Ads &amp; pricing', d: 'Flipkart Ads campaigns launch, prices tuned against competitors.' },
      { w: 'Days 60–90', t: 'Scale &amp; sale events', d: 'Expand winners, plan deals and stock for the next big sale.' },
    ],
    faqs: [
      { q: 'How long does Flipkart seller registration take?', a: 'With your GST, bank and brand documents ready, onboarding is usually quick. We prepare everything and follow up until your account and brand are approved.' },
      { q: 'What is a Flipkart seller tier?', a: 'Flipkart rates sellers on metrics like cancellations, returns, delivery speed and customer ratings. Higher tiers bring benefits, so we track and improve these metrics every week.' },
      { q: 'How do Flipkart Ads work?', a: 'Product listing ads show your products in search and on product pages, and you pay when shoppers click. We run campaigns by product, cut wasted spend and scale what converts.' },
      { q: 'What is SPF?', a: 'The Seller Protection Fund covers certain losses, such as damaged or missing returns. We file and follow up on claims so you recover what you are owed.' },
      { q: 'Can you manage Flipkart and Amazon together?', a: 'Yes. Most of our clients sell on more than one marketplace. One dedicated team manages all your channels, with one combined report.' },
    ],
  },
  {
    slug: 'meesho',
    name: 'Meesho',
    color: '#F43397',
    title: 'Meesho Seller Account Management Services | Keystone Ecommerce',
    description: 'Grow on Meesho with Keystone: supplier onboarding, bulk catalog uploads, profit-first pricing, Meesho Ads and lower returns and RTO.',
    eyebrow: 'Meesho account management',
    h1: 'Grow on Meesho with <span class="hl">smart pricing</span> and fewer returns',
    lead: 'Meesho rewards sharp prices, fast catalog updates and low return rates. Keystone manages all three, so you can sell at volume without losing margin.',
    managed: ['Supplier Panel registration', 'Bulk catalog uploads', 'Price &amp; margin planning', 'Meesho Ads campaigns', 'Returns, RTO &amp; claims', 'Quality rating &amp; penalties'],
    whyTitle: 'Why brands <span class="hl">sell on Meesho</span>',
    why: [
      { icon: 'user', t: 'Value buyers across Bharat', d: 'Meesho reaches millions of price-conscious shoppers in smaller towns and cities.' },
      { icon: 'finance', t: 'Zero commission model', d: 'Meesho charges sellers no commission on orders, so your pricing strategy decides your margin.' },
      { icon: 'bolt', t: 'Quick to start', d: 'Simple registration and a supplier panel built for fast, bulk catalog uploads.' },
      { icon: 'catalog', t: 'Catalog volume wins', d: 'More well-made catalogs mean more visibility in shopper feeds and search.' },
    ],
    services: [
      { icon: 'account', t: 'Supplier onboarding', d: 'Registration, documentation and pickup setup on the Meesho Supplier Panel.' },
      { icon: 'catalog', t: 'Bulk cataloging', d: 'Fast, guideline-compliant uploads for colour, size and design variants.' },
      { icon: 'chart', t: 'Profit-first pricing', d: 'Prices worked out from your true cost, including shipping and expected returns.' },
      { icon: 'ads', t: 'Meesho Ads', d: 'Ad campaigns on your best catalogs, tracked against real order profit.' },
      { icon: 'camera', t: 'Product images', d: 'Clear, honest images that match the product and cut "not as shown" returns.' },
      { icon: 'shield', t: 'Returns &amp; claims', d: 'Return and RTO tracking, with claims filed for wrong or damaged returns.' },
    ],
    problems: [
      { p: 'Plenty of orders, very little profit', f: 'We model each product\'s true cost, including shipping and returns, then reprice so every order makes money.' },
      { p: 'High RTO and customer returns', f: 'We improve images, size charts and descriptions to set accurate expectations, and dispute wrong or damaged returns.' },
      { p: 'Catalogs rejected or getting no views', f: 'We prepare images and attributes to Meesho guidelines and upload in bulk, fast.' },
      { p: 'Penalties for quality issues', f: 'We track quality ratings and complaints weekly and fix the products behind them before penalties hit.' },
    ],
    roadmap: [
      { w: 'Days 1–15', t: 'Audit &amp; costing', d: 'Account review and a true-cost sheet for every product you sell.' },
      { w: 'Days 15–30', t: 'Catalog refresh', d: 'Better images and attributes, plus new variants uploaded in bulk.' },
      { w: 'Days 30–60', t: 'Pricing &amp; ads', d: 'Profit-first prices go live and Meesho Ads push your best catalogs.' },
      { w: 'Days 60–90', t: 'Cut returns &amp; scale', d: 'Fix high-return products, then scale the winners into new variants.' },
    ],
    faqs: [
      { q: 'Does Meesho really charge 0% commission?', a: 'Meesho runs a zero-commission model for sellers. You still carry costs such as shipping on returns and any penalties, which is why we plan prices carefully.' },
      { q: 'Can I sell on Meesho without GST?', a: 'Meesho has allowed eligible sellers to register with an Enrolment ID instead of a GSTIN. We check what applies to your business and products before you register.' },
      { q: 'Why are my Meesho returns so high?', a: 'Usually it comes down to images or sizes that do not match the product, or quality issues. We find the products causing returns and fix the listing or the product.' },
      { q: 'How many catalogs should I upload?', a: 'More quality catalogs usually means more visibility. We help you plan colour, size and design variants so you cover demand without wasting effort.' },
      { q: 'Do you run Meesho Ads?', a: 'Yes. We run Meesho Ads on your strongest catalogs and judge them on profit per order, not just clicks.' },
    ],
  },
  {
    slug: 'myntra',
    name: 'Myntra',
    color: '#FF3F6C',
    title: 'Myntra Seller Onboarding & Account Management | Keystone Ecommerce',
    description: 'Launch and grow your fashion brand on Myntra with Keystone: brand onboarding, style-guide catalogs, model photoshoots, size charts and EORS planning.',
    eyebrow: 'Myntra account management',
    h1: 'Launch and scale your fashion brand on <span class="hl">Myntra</span>',
    lead: 'Myntra is selective and style-led. Keystone takes you from onboarding approval to a polished catalog, model shoots and sale-event planning, so your brand looks the part.',
    managed: ['Partner onboarding', 'Style-guide compliant catalog', 'Model &amp; product photoshoots', 'Size charts &amp; attributes', 'EORS &amp; sale-event planning', 'Ads, returns &amp; reconciliation'],
    whyTitle: 'Why brands <span class="hl">sell on Myntra</span>',
    why: [
      { icon: 'user', t: 'India\'s fashion destination', d: 'Shoppers come to Myntra specifically for fashion, beauty and lifestyle brands.' },
      { icon: 'design', t: 'Brand-first experience', d: 'Rich imagery and brand pages help premium and D2C labels stand out.' },
      { icon: 'bolt', t: 'Big sale seasons', d: 'End of Reason Sale (EORS) and festive sales drive huge spikes in demand.' },
      { icon: 'star', t: 'Loyal, repeat buyers', d: 'Style-aware customers come back when the fit and quality are right.' },
    ],
    services: [
      { icon: 'account', t: 'Brand onboarding', d: 'Brand documents, sample catalog and pricing prepared the way Myntra expects.' },
      { icon: 'catalog', t: 'Catalog &amp; style guide', d: 'Attributes, descriptions and naming that follow Myntra catalog standards.' },
      { icon: 'camera', t: 'Model photoshoots', d: 'Model and flat-lay shoots that meet Myntra image specs, angles and backgrounds.' },
      { icon: 'design', t: 'Size &amp; fit content', d: 'Accurate size charts and fit notes that cut "does not fit" returns.' },
      { icon: 'ads', t: 'Ads &amp; sale events', d: 'Myntra Ads and EORS planning: discounts, stock and visibility in one plan.' },
      { icon: 'finance', t: 'Returns &amp; reconciliation', d: 'Return tracking, payment reconciliation and claims for eligible losses.' },
    ],
    problems: [
      { p: 'Brand onboarding not approved', f: 'We prepare brand documents, a sample catalog and pricing in the format Myntra\'s teams look for.' },
      { p: 'Images rejected for style guidelines', f: 'Our shoots follow Myntra image specs for angles, backgrounds and model poses.' },
      { p: 'Too many size-related returns', f: 'Accurate size charts, fit notes and measurements cut "does not fit" returns.' },
      { p: 'Unprepared for EORS', f: 'We plan stock, discounts and ads weeks ahead so you sell through, not out.' },
    ],
    roadmap: [
      { w: 'Days 1–15', t: 'Brand readiness', d: 'Brand fit check, documents, pricing and a sample catalog for application.' },
      { w: 'Days 15–30', t: 'Shoot &amp; catalog', d: 'Model and product shoots, then style-guide compliant listings.' },
      { w: 'Days 30–60', t: 'Go live &amp; promote', d: 'Catalog goes live, with ads and offers to build early ratings.' },
      { w: 'Days 60–90', t: 'Sale-event growth', d: 'Fix fit issues, expand winning styles and prepare for EORS.' },
    ],
    faqs: [
      { q: 'Who can sell on Myntra?', a: 'Myntra focuses on fashion, beauty and lifestyle brands, and reviews brands before onboarding them. We assess your fit and prepare a strong application.' },
      { q: 'Which fulfilment models does Myntra offer?', a: 'Myntra offers models where you ship orders yourself as well as options where inventory sits closer to Myntra. We help you pick the one that suits your volume and catalog.' },
      { q: 'Do you handle model photoshoots?', a: 'Yes. We plan and run model and product shoots to Myntra image specifications, then edit and upload the images for you.' },
      { q: 'What is EORS?', a: 'End of Reason Sale is Myntra\'s flagship sale season. Good stock, pricing and ad planning before EORS can make it the biggest week of your year.' },
      { q: 'How long until my brand is live on Myntra?', a: 'It depends on Myntra\'s review of your brand. Once you are approved, we get your shoot done and catalog live as quickly as possible.' },
    ],
  },
  {
    slug: 'others',
    name: 'More channels',
    navName: 'JioMart, Ajio &amp; more',
    color: '#8A93A8',
    title: 'JioMart, Ajio, Nykaa & Shopify Store Management | Keystone Ecommerce',
    description: 'Expand beyond Amazon and Flipkart. Keystone sets up and manages your stores on JioMart, Ajio, Nykaa and your own Shopify website.',
    eyebrow: 'Other marketplaces',
    h1: 'Grow beyond the big four with <span class="hl">JioMart, Ajio, Nykaa</span> and your own store',
    lead: 'Every new channel is a new set of customers. Keystone sets up and manages your stores on India\'s fast-growing marketplaces and your own Shopify website, all under one team.',
    managed: ['JioMart seller setup', 'Ajio brand onboarding', 'Nykaa beauty &amp; fashion listings', 'Shopify D2C website', 'Inventory sync across channels', 'One combined report'],
    platforms: [
      { name: 'JioMart', color: '#0078AD', d: 'Reliance\'s marketplace for grocery, home, electronics and general merchandise.', items: ['Seller registration &amp; onboarding', 'Catalog uploads &amp; pricing', 'Order and inventory management'] },
      { name: 'Ajio', color: '#2C4152', d: 'Reliance\'s fashion platform for curated, trend-led and premium labels.', items: ['Brand onboarding application', 'Fashion catalog &amp; imagery', 'Sale-event planning'] },
      { name: 'Nykaa', color: '#E40046', d: 'India\'s leading destination for beauty, personal care and fashion buyers.', items: ['Brand onboarding &amp; compliance', 'Rich product content', 'Offers and visibility'] },
      { name: 'Shopify', color: '#5E8E3E', d: 'Your own D2C website, with full control of your brand, data and margin.', items: ['Store setup &amp; theme design', 'Payments &amp; shipping integration', 'SEO and conversion improvements'] },
    ],
    services: [
      { icon: 'account', t: 'Channel onboarding', d: 'Registration, documents and approvals for each new marketplace.' },
      { icon: 'catalog', t: 'Catalog sync', d: 'Your catalog adapted to each platform\'s format, without retyping everything.' },
      { icon: 'chart', t: 'Inventory &amp; orders', d: 'Stock kept in sync across channels to avoid overselling and cancellations.' },
      { icon: 'design', t: 'Store design', d: 'Shopify themes, banners and brand pages that feel like your brand.' },
      { icon: 'ads', t: 'Ads &amp; promotions', d: 'Channel ads and offers planned around each platform\'s sale calendar.' },
      { icon: 'finance', t: 'Reconciliation &amp; GST', d: 'Payments matched across every channel, with GST-ready reports.' },
    ],
    problems: [
      { p: 'Too dependent on one marketplace', f: 'We add channels one at a time, starting where your products and margins fit best.' },
      { p: 'Overselling across channels', f: 'We set up inventory sync and stock buffers so one sale never becomes two cancellations.' },
      { p: 'No time to learn new seller panels', f: 'Our team already knows each platform, so you skip the learning curve completely.' },
      { p: 'No owned customers or data', f: 'A Shopify store gives you your own customers, email list and margins, alongside marketplaces.' },
    ],
    roadmap: [
      { w: 'Days 1–15', t: 'Channel plan', d: 'We pick the next channels by category fit, margin and effort.' },
      { w: 'Days 15–30', t: 'Onboarding', d: 'Registrations, approvals and catalog adapted to each platform.' },
      { w: 'Days 30–60', t: 'Go live', d: 'Listings live, inventory synced and launch offers running.' },
      { w: 'Days 60–90', t: 'Grow', d: 'Ads, sale events and a combined report across every channel.' },
    ],
    faqs: [
      { q: 'Which marketplace should I add next?', a: 'It depends on your category. Fashion brands often do well on Ajio and Myntra, beauty brands on Nykaa, and everyday products on JioMart. We recommend channels based on fit and margin.' },
      { q: 'Do I need my own website if I sell on marketplaces?', a: 'It is not required, but a Shopify store lets you own customer relationships, run your own offers and keep more margin. Many brands run both.' },
      { q: 'How do you stop overselling across channels?', a: 'We set up inventory sync, using tools where needed, and keep safety buffers on fast-moving products so stock stays accurate everywhere.' },
      { q: 'Can you manage all channels in one package?', a: 'Yes. Our packages are based on the number of marketplaces and SKUs, and you get one team and one combined report for every channel.' },
    ],
  },
];

const ORDER = ['amazon', 'flipkart', 'meesho', 'myntra', 'others'];
const byslug = Object.fromEntries(marketplaces.map((m) => [m.slug, m]));

const icon = (name) => `<svg><use href="#i-${name}"/></svg>`;

function heroCard(m) {
  const items = m.managed.map((x, i) => `<li style="--i:${i}"><span class="tick">${icon('check')}</span>${x}</li>`).join('\n                ');
  return `
          <div class="mgr-card" data-draw data-tilt style="--mp:${m.color}">
            <div class="mgr-head">
              <span class="mgr-word">${m.slug === 'others' ? 'More channels' : m.name}</span>
              <span class="live"><i></i>Managed by Keystone</span>
            </div>
            <ul class="mgr-list">
                ${items}
            </ul>
            <div class="mgr-foot">
              <div><small>Your dedicated team</small><b>Manager · Ads · Catalog · Design · Accounts</b></div>
              <div class="mgr-bar" aria-hidden="true"><span></span></div>
            </div>
          </div>
          <div class="float-card fc-report">
            <span class="fc-icon">${icon('chart')}</span>
            <div><b>Weekly report sent</b><small>Sales, ads &amp; account health</small></div>
          </div>`;
}

function whySection(m) {
  if (m.platforms) {
    const cards = m.platforms
      .map(
        (p) => `
          <article class="plat-card" data-reveal style="--c:${p.color}">
            <span class="plat-name">${p.name}</span>
            <p>${p.d}</p>
            <ul class="checks">${p.items.map((i) => `<li>${icon('check')}${i}</li>`).join('')}</ul>
          </article>`
      )
      .join('');
    return `
    <section class="section why-mp">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">Channels we manage</span>
          <h2>More marketplaces, <span class="hl">one team</span></h2>
          <p>Add new sales channels without hiring new people. We handle onboarding, catalog and daily operations on each one.</p>
        </div>
        <div class="plat-grid">${cards}
        </div>
      </div>
    </section>`;
  }
  const cards = m.why
    .map(
      (w) => `
          <div class="why-card" data-reveal>
            <span class="wp-icon">${icon(w.icon)}</span>
            <h3>${w.t}</h3>
            <p>${w.d}</p>
          </div>`
    )
    .join('');
  return `
    <section class="section why-mp">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">The opportunity</span>
          <h2>${m.whyTitle}</h2>
        </div>
        <div class="why-cards">${cards}
        </div>
      </div>
    </section>`;
}

function servicesSection(m) {
  const cards = m.services
    .map(
      (s) => `
          <div class="svc-card" data-reveal data-tilt>
            <span class="svc-icon">${icon(s.icon)}</span>
            <h3>${s.t}</h3>
            <p>${s.d}</p>
          </div>`
    )
    .join('');
  const where = m.slug === 'others' ? 'every channel' : m.name;
  return `
    <section class="section services">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">What we manage</span>
          <h2>Everything your ${m.slug === 'others' ? '' : m.name + ' '}store needs, <span class="hl">handled</span></h2>
          <p>One dedicated Keystone team covers every part of selling on ${where}, so nothing falls through the cracks.</p>
        </div>
        <div class="services-grid cols-3">${cards}
        </div>
      </div>
    </section>`;
}

function problemsSection(m) {
  const rows = m.problems
    .map(
      (p, i) => `
          <div class="prob" data-reveal>
            <span class="prob-num">0${i + 1}</span>
            <div class="prob-q"><small>The problem</small><h3>${p.p}</h3></div>
            <span class="prob-arrow" aria-hidden="true">${icon('arrow')}</span>
            <div class="prob-a"><small>How we fix it</small><p>${p.f}</p></div>
          </div>`
    )
    .join('');
  return `
    <section class="section problems">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">Sound familiar?</span>
          <h2>Problems we fix <span class="hl">every week</span></h2>
          <p>These are the issues sellers bring to us most often, and what we do about them.</p>
        </div>
        <div class="prob-list">${rows}
        </div>
      </div>
    </section>`;
}

function roadmapSection(m) {
  const steps = m.roadmap
    .map(
      (r, i) => `
          <div class="step" data-reveal>
            <span class="step-num">0${i + 1}</span>
            <h3>${r.t}</h3>
            <p>${r.d}</p>
            <small>${r.w}</small>
          </div>`
    )
    .join('');
  return `
    <section class="section process dark">
      <div class="container">
        <div class="section-head center" data-reveal>
          <span class="eyebrow eyebrow-dark">Your first 90 days</span>
          <h2>What happens after you <span class="hl">sign up</span></h2>
          <p>A clear plan from day one. You always know what we're working on, and why.</p>
        </div>
        <div class="timeline">
          <div class="timeline-line" aria-hidden="true"><span class="timeline-fill"></span></div>${steps}
        </div>
      </div>
    </section>`;
}

function relatedSection(m) {
  const others = ORDER.filter((s) => s !== m.slug).map((s) => byslug[s]);
  const cards = others
    .map(
      (o) => `
          <a class="rel-card" href="${o.slug}.html" data-reveal style="--c:${o.color}">
            <span class="rel-name">${o.navName || o.name}</span>
            <span class="rel-desc">${o.eyebrow}</span>
            <span class="rel-go">${icon('arrow')}</span>
          </a>`
    )
    .join('');
  return `
    <section class="section related">
      <div class="container">
        <div class="section-head" data-reveal>
          <span class="eyebrow">Sell everywhere</span>
          <h2>Explore other <span class="hl">marketplaces</span></h2>
        </div>
        <div class="rel-grid">${cards}
        </div>
      </div>
    </section>`;
}

function page(m) {
  const canonical = `${SITE}/marketplaces/${m.slug}.html`;
  const label = m.navName || m.name;
  const schema = `  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: m.title.split(' | ')[0],
    serviceType: `${m.slug === 'others' ? 'Marketplace' : m.name} account management`,
    provider: { '@type': 'ProfessionalService', name: 'Keystone Ecommerce', url: `${SITE}/` },
    areaServed: 'IN',
    url: canonical,
    description: m.description,
  })}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Marketplaces', item: `${SITE}/marketplaces/amazon.html` },
      { '@type': 'ListItem', position: 3, name: label.replace(/&amp;/g, '&'), item: canonical },
    ],
  })}
  </script>
${faqSchema(m.faqs)}`;

  const { top, bottom } = shell({ prefix: PREFIX, activeNav: 'Marketplaces' });
  const preselect = m.slug === 'others' ? ['Other marketplace'] : [m.name];

  return `${head({ title: m.title, description: m.description, canonical, prefix: PREFIX, schema })}
${top}
  <main id="main" class="mp-page" style="--mp:${m.color}">

    <!-- ================= PAGE HERO ================= -->
    <section class="hero page-hero">
      <div class="hero-bg" aria-hidden="true">
        <div class="grid-lines"></div>
        <div class="glow glow-1"></div>
        <div class="glow glow-2 glow-mp"></div>
      </div>
      <div class="container hero-inner">
        <div class="hero-copy">
          <nav class="crumbs" aria-label="Breadcrumb" data-hero>
            <a href="../index.html">Home</a><span>/</span><span>Marketplaces</span><span>/</span><span aria-current="page">${label}</span>
          </nav>
          <span class="eyebrow eyebrow-dark" data-hero><span class="mp-pip"></span>${m.eyebrow}</span>
          <h1 data-hero>${m.h1}</h1>
          <p class="lead" data-hero>${m.lead}</p>
          <div class="hero-ctas" data-hero>
            <a href="#audit" class="btn btn-primary btn-lg magnetic">Get a Free ${m.slug === 'others' ? 'Channel' : m.name} Audit ${icon('arrow')}</a>
            <a href="https://wa.me/918267060697?text=${encodeURIComponent(`Hi Keystone, I'd like help with ${m.slug === 'others' ? 'other marketplaces' : m.name}.`)}" target="_blank" rel="noopener" class="btn btn-ghost-light btn-lg">${icon('whatsapp')} Talk on WhatsApp</a>
          </div>
        </div>
        <div class="hero-visual" aria-hidden="true">${heroCard(m)}
        </div>
      </div>
    </section>
${whySection(m)}
${servicesSection(m)}
${roadmapSection(m)}
${problemsSection(m)}
${faqBlock(m.faqs)}
${relatedSection(m)}
${auditCta({
  heading: m.slug === 'others' ? 'Ready to add your next sales channel?' : `Find out what's holding your ${m.name} store back`,
  text: `Share a few details and we'll review your ${m.slug === 'others' ? 'catalog and channels' : m.name + ' listings, pricing, ads and account health'}, then send you a free action plan within 48 hours.`,
  preselect,
})}
  </main>

  ${bottom}`;
}

mkdirSync(join(ROOT, 'marketplaces'), { recursive: true });
for (const m of marketplaces) {
  const out = join(ROOT, 'marketplaces', `${m.slug}.html`);
  writeFileSync(out, page(m));
  console.log('built', `marketplaces/${m.slug}.html`);
}
