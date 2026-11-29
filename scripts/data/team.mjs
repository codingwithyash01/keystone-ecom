// Team shown on the About Us page.
// PHOTOS: save a square or portrait photo (at least 800px wide, JPG/WebP) at the `photo` path.
// Until the file exists, the card shows the person's initials instead (no broken image).
export const team = [
  {
    name: 'Lokesh Kumar',
    role: 'Director',
    initials: 'LK',
    photo: '/assets/img/team/lokesh-kumar.jpg',
    bio: 'Lokesh leads Keystone Ecommerce and oversees every client account. He sets each brand\'s marketplace strategy and makes sure listings, pricing, advertising and account health are handled with care and accountability.',
    credentials: [
      { icon: 'catalog', text: 'Degree in E-commerce' },
      { icon: 'clock', text: '5 years of experience' },
      { icon: 'shield', text: 'Certified in ecommerce account handling from a registered firm' },
    ],
  },
  {
    name: 'Yash Verma',
    role: 'Marketing Head',
    initials: 'YV',
    photo: '/assets/img/team/yash-verma.jpg',
    bio: 'Yash heads marketing and growth at Keystone. He brings a technology background to marketplace advertising, brand visibility and performance reporting, so every campaign decision is backed by data.',
    credentials: [
      { icon: 'account', text: 'Postgraduate degree in Computer Science' },
      { icon: 'clock', text: '5 years of experience' },
    ],
  },
];
