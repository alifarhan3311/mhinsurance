// Heading and search description for every page. Full page content arrives in later phases.
export const PAGES = {
  home: {
    title: 'Insurance in Scarborough, Ontario',
    heading: 'Building financial foundations for families.',
    intro:
      'Life, health, business, property and auto insurance for families and small businesses across Ontario.',
    actions: [
      { label: 'Get a Free Quote', to: '/quote', variant: 'primary' },
      { label: 'Book a Consultation', to: '/contact', variant: 'secondary' },
    ],
  },
  about: {
    title: 'About',
    heading: 'About MH Insurance',
    intro:
      'We are based in Scarborough, serve families across Ontario, and are part of the Experior Financial Group network.',
  },
  services: {
    title: 'Insurance services',
    heading: 'Insurance services',
    intro: 'Eleven kinds of coverage for your family, your business and the things you own.',
  },
  quote: {
    title: 'Get a quote',
    heading: 'Get a quote',
    intro: 'Tell us what you need covered. For now, please call or email us to start your quote.',
  },
  contact: {
    title: 'Contact',
    heading: 'Contact us',
    intro:
      "Call, email or visit our Scarborough office. Outside office hours, send us a message and we'll reply the next business day.",
  },
  resources: {
    title: 'Resources',
    heading: 'Resources',
    intro: 'Plain-language guides to choosing and using insurance in Canada.',
  },
  article: {
    title: 'Article',
    heading: 'Article',
    intro: 'Our guides are being written. Call or email us if you have a question in the meantime.',
  },
  faq: {
    title: 'Frequently asked questions',
    heading: 'Frequently asked questions',
    intro: 'Answers about getting started, products, applications, claims and privacy.',
  },
  careers: {
    title: 'Careers',
    heading: 'Become a licensed associate',
    intro: 'What the role involves, how licensing works, and how to apply.',
  },
  privacy: {
    title: 'Privacy policy',
    heading: 'Privacy policy',
    intro: 'What we collect, why we collect it, and how to ask us to show or delete it.',
  },
  terms: {
    title: 'Terms',
    heading: 'Terms of use',
    intro: 'The terms that apply when you use this website.',
  },
  accessibility: {
    title: 'Accessibility',
    heading: 'Accessibility',
    intro:
      'We want everyone to be able to use this website. Call or email us if something gets in your way.',
  },
  notFound: {
    title: 'Page not found',
    heading: "We can't find that page",
    intro: 'The address may have changed. Start from the home page, or browse our services.',
    actions: [
      { label: 'Go to home page', to: '/', variant: 'primary' },
      { label: 'See all services', to: '/services', variant: 'secondary' },
    ],
  },
};

export const ADMIN_PAGES = {
  login: 'Log in',
  dashboard: 'Dashboard',
  leads: 'Leads',
  lead: 'Lead details',
  quotes: 'Quotes',
  appointments: 'Appointments',
  articles: 'Articles',
  settings: 'Settings',
  notFound: 'Page not found',
};
