export const QUOTE_LINK = { label: 'Get a Quote', to: '/quote' };
export const ALL_SERVICES_LINK = { label: 'All services', to: '/services' };

// `menu: 'services'` opens the services panel instead of going straight to a page.
export const MAIN_NAV = [
  { label: 'Services', to: '/services', menu: 'services' },
  { label: 'About', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'Contact', to: '/contact' },
];

export const QUICK_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Resources', to: '/resources' },
  { label: 'FAQ', to: '/faq' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
  { label: 'Get a Quote', to: '/quote' },
];

export const LEGAL_LINKS = [
  { label: 'Privacy policy', to: '/privacy-policy' },
  { label: 'Terms', to: '/terms' },
  { label: 'Accessibility', to: '/accessibility' },
];

export const ADMIN_NAV = [
  { label: 'Dashboard', to: '/admin' },
  { label: 'Leads', to: '/admin/leads' },
  { label: 'Quotes', to: '/admin/quotes' },
  { label: 'Appointments', to: '/admin/appointments' },
  { label: 'Articles', to: '/admin/articles' },
  { label: 'Settings', to: '/admin/settings' },
];
