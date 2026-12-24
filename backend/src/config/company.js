// Business details used in emails. Keep in step with frontend/src/config/company.js.
export const COMPANY = {
  name: 'MH Insurance',
  address: '3001 Markham Rd, Unit 20, Scarborough, ON, Canada',
  phones: [
    { label: 'Local', display: '+1 (416) 939-9378', tel: '+14169399378' },
    { label: 'Toll-Free', display: '+1 (844) 939-9378', tel: '+18449399378' },
  ],
  email: 'info@mhenterprises.ca',
  hours: [
    { days: 'Monday – Friday', time: '9:00 AM – 6:00 PM' },
    { days: 'Saturday – Sunday', time: 'Closed' },
  ],
  timezone: 'America/Toronto',
};

export const SERVICE_NAMES = {
  'term-life-insurance': 'Term Life Insurance',
  'universal-life-insurance': 'Universal Life Insurance',
  'health-insurance': 'Health Insurance',
  'critical-illness-insurance': 'Critical Illness Insurance',
  'disability-insurance': 'Disability Insurance',
  'funeral-insurance': 'Funeral Insurance',
  'group-benefits-insurance': 'Group Benefits Insurance',
  'business-insurance': 'Business Insurance',
  'pet-insurance': 'Pet Insurance',
  'home-insurance': 'Home Insurance',
  'auto-insurance': 'Auto Insurance',
};

export const SERVICE_SLUGS = Object.keys(SERVICE_NAMES);
