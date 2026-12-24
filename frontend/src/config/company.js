// Single source of truth for business details.
export const COMPANY = {
  name: 'MH Insurance',
  legalGroup: 'Experior Financial Group',
  tagline:
    'Building financial foundations for families — protection today, a legacy tomorrow.',
  address: {
    street: '3001 Markham Rd, Unit 20',
    city: 'Scarborough',
    province: 'ON',
    country: 'Canada',
    full: '3001 Markham Rd, Unit 20, Scarborough, ON, Canada',
    mapsQuery: '3001 Markham Rd Unit 20 Scarborough ON Canada',
  },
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
  social: {
    instagram: 'https://www.instagram.com/mhenterprises_insurance/',
  },
};

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.address.mapsQuery,
)}`;

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(
  COMPANY.address.mapsQuery,
)}&output=embed`;
