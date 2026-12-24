// Page titles and descriptions for search engines and link previews.
export const META = {
  home: {
    title: 'Insurance broker in Scarborough, Ontario',
    description:
      'Life, health, disability, group benefits, home and auto insurance for families and small businesses in Scarborough and across Ontario. Free consultation.',
  },
  about: {
    title: 'About us',
    description:
      'A local insurance office in Scarborough serving families and small businesses across Ontario, as part of the Experior Financial Group network.',
  },
  services: {
    title: 'Insurance services in Ontario',
    description:
      'Compare eleven kinds of insurance, from term life and critical illness to group benefits, home and auto coverage in Ontario.',
  },
  quote: {
    title: 'Get a free insurance quote',
    description:
      'Tell us what you need covered and a licensed adviser in Scarborough will reply within one business day.',
  },
  contact: {
    title: 'Contact our Scarborough office',
    description:
      'Call, email or visit MH Insurance at 3001 Markham Rd, Unit 20, Scarborough. Book a free consultation, Monday to Friday, 9 to 6.',
  },
  resources: {
    title: 'Insurance guides for Ontario families',
    description:
      'Plain-language guides to life, health, business and newcomer insurance in Ontario.',
  },
  faq: {
    title: 'Insurance questions answered',
    description:
      'Answers about getting started, insurance products, applications, claims and privacy.',
  },
  careers: {
    title: 'Become a licensed insurance associate',
    description:
      'What an insurance associate does, how LLQP licensing works in Ontario and how to apply to MH Insurance.',
  },
  privacy: {
    title: 'Privacy policy',
    description: 'What MH Insurance collects, why, how long we keep it and how to access or delete it.',
  },
  terms: { title: 'Terms of use', description: 'The terms that apply when you use this website.' },
  accessibility: {
    title: 'Accessibility',
    description: 'How we make this website accessible and how to tell us about a problem.',
  },
  notFound: { title: 'Page not found' },
};

export const SERVICES_PAGE = {
  title: 'Insurance for every part of your life',
  intro: 'Find the coverage you are looking for, or browse by category.',
  searchLabel: 'Search services',
  filterLabel: 'Category',
  all: 'All',
  learnMore: 'Learn more',
  count: (count) => (count === 1 ? '1 service' : `${count} services`),
  empty: 'No services match. Try a different word, or call us and we will point you the right way.',
  ctaTitle: 'Not sure what you need?',
  ctaIntro: 'That is what the first conversation is for. It is free.',
};

export const NOT_FOUND = {
  heading: "We can't find that page",
  intro: 'The address may have changed. Start from the home page, or browse our services.',
  actions: [
    { label: 'Go to home page', to: '/', variant: 'primary' },
    { label: 'See all services', to: '/services', variant: 'secondary' },
  ],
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
