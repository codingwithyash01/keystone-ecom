// Packages & pricing. Prices are monthly starting prices in INR.
// Items marked `suggested: true` were added as differentiators. Confirm or edit them.
export const PHOTO_PRICE = 50; // ₹ per edited product image, charged separately

export const packages = [
  {
    id: 'basic',
    name: 'Basic',
    price: 2999,
    tagline: 'For new and small sellers who want a reliable team to keep their store running.',
    cta: 'Start with Basic',
    highlights: [
      'Up to 20 new listings per month',
      '5 A+ content pages per month',
      'Dedicated team to maintain your account',
      '1 marketplace of your choice',
      'Weekly account health checks',
      'Monthly performance report',
      'Support on WhatsApp &amp; email (reply within 24 hours)',
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 3999,
    popular: true,
    tagline: 'For growing brands that want unlimited listings and a priority manager.',
    cta: 'Go Premium',
    highlights: [
      'Unlimited listings on any platform',
      'Unlimited A+ content',
      'Dedicated priority account manager',
      'All the marketplaces you sell on',
      'Daily account health monitoring',
      'Weekly report + monthly review call',
      'Priority support (same business day)',
    ],
  },
];

// Full comparison table. true = included, false = not included, string = details
export const compare = [
  { group: 'Listings &amp; content' },
  { f: 'New product listings', basic: '20 per month', premium: 'Unlimited' },
  { f: 'Marketplaces covered', basic: '1 marketplace', premium: 'All you sell on', suggested: true },
  { f: 'A+ content pages', basic: '5 per month', premium: 'Unlimited' },
  { f: 'Keyword research &amp; SEO titles', basic: true, premium: true, suggested: true },
  { f: 'Listing error &amp; suppression fixes', basic: true, premium: true, suggested: true },
  { f: 'Variation &amp; size mapping', basic: true, premium: true, suggested: true },
  { group: 'Account management' },
  { f: 'Team to maintain your account', basic: true, premium: true },
  { f: 'Dedicated priority account manager', basic: false, premium: true },
  { f: 'Account health monitoring', basic: 'Weekly', premium: 'Daily', suggested: true },
  { f: 'Order, return &amp; claim follow-up', basic: true, premium: true, suggested: true },
  { f: 'Pricing &amp; competitor monitoring', basic: 'Monthly', premium: 'Weekly', suggested: true },
  { f: 'Inventory &amp; stock alerts', basic: false, premium: true, suggested: true },
  { group: 'Growth' },
  { f: 'Sponsored ads setup', basic: true, premium: true, suggested: true },
  { f: 'Ads optimisation', basic: 'Monthly', premium: 'Weekly', suggested: true },
  { f: 'Sale-event planning (Prime Day, Big Billion Days)', basic: false, premium: true, suggested: true },
  { f: 'Competitor &amp; category analysis', basic: false, premium: true, suggested: true },
  { group: 'Reporting &amp; support' },
  { f: 'Performance report', basic: 'Monthly', premium: 'Weekly', suggested: true },
  { f: 'Strategy review call', basic: false, premium: 'Monthly', suggested: true },
  { f: 'Support response time', basic: 'Within 24 hours', premium: 'Same business day', suggested: true },
  { group: 'Add-ons' },
  { f: 'Product photography', basic: '₹50 per image', premium: '₹50 per image' },
  { f: 'Ad budget', basic: 'Paid to marketplace', premium: 'Paid to marketplace', suggested: true },
];
