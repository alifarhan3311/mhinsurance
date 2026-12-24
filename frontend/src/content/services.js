// Service copy is taken word for word from section 6 of the build plan. Do not reword it here.

export const SERVICE_CATEGORIES = [
  { id: 'life', name: 'Life' },
  { id: 'supplemental-health', name: 'Supplemental Health' },
  { id: 'final-expense', name: 'Final Expense' },
  { id: 'business', name: 'Business' },
  { id: 'lifestyle', name: 'Lifestyle' },
  { id: 'property-auto', name: 'Property & Auto' },
];

// Shown at the bottom of every service page where `partnerDisclosure` is true.
export const PARTNER_DISCLOSURE =
  'Offered through MH Insurance as part of the Experior Financial Group network and its partner carriers. Coverage, eligibility, and terms are set by the issuing insurer and vary by province.';

export const SERVICES = [
  {
    slug: 'term-life-insurance',
    name: 'Term Life Insurance',
    category: 'life',
    oneLiner: 'Affordable protection for the years your family depends on it most.',
    intro:
      'Term life covers you for a set period — commonly 10, 20, or 30 years — at a lower cost than permanent coverage. Families use it to replace income, pay off a mortgage, and make sure children are provided for if a parent is no longer there.',
    goodFor: [
      'Young families',
      'Mortgage holders',
      'Income replacement',
      'Parents with dependent children',
    ],
    keyPoints: [
      'Lower premiums than permanent coverage for the same benefit',
      'Fixed term, fixed payments',
      'Tax-free benefit paid to your beneficiaries',
      'Many policies convertible to permanent coverage later without a new medical',
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'universal-life-insurance',
    name: 'Universal Life Insurance',
    category: 'life',
    oneLiner: 'Lifetime protection with room to grow.',
    intro:
      "Universal life combines permanent coverage with a flexible savings component. It stays with you for life and lets you adjust premiums and coverage as your circumstances change, while the policy's cash value has potential to grow over the long term.",
    goodFor: [
      'Estate planning',
      'Long-term wealth transfer',
      'High-income earners who have maxed registered accounts',
      'Business owners',
    ],
    keyPoints: [
      'Coverage for life, not a fixed term',
      'Flexible premium and death benefit options',
      'Tax-advantaged growth potential on the cash value',
      'Can be used as a legacy and estate-planning tool',
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'health-insurance',
    name: 'Health Insurance',
    category: 'supplemental-health',
    oneLiner: "Cover what your provincial plan doesn't.",
    intro:
      "Provincial health plans don't cover everything. Supplemental health insurance helps with prescriptions, dental, vision, paramedical services, and other day-to-day medical costs that come out of pocket.",
    goodFor: [
      'Self-employed',
      'Contractors and gig workers',
      'Families without workplace benefits',
      'New residents of Canada',
      'Retirees leaving a group plan',
    ],
    keyPoints: [
      'Prescription drug coverage',
      'Dental and vision',
      'Paramedical services such as physiotherapy, massage, and chiropractic',
      'Plans for individuals, couples, and families',
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'critical-illness-insurance',
    name: 'Critical Illness Insurance',
    category: 'supplemental-health',
    oneLiner: 'A lump sum when a diagnosis changes everything.',
    intro:
      "If you're diagnosed with a covered serious condition, critical illness insurance pays a tax-free lump sum. You decide how to use it — treatment not covered by your provincial plan, travel for care, a mortgage payment, or simply time off work without financial pressure.",
    goodFor: [
      'Sole earners',
      'Families with a health history',
      'Anyone without workplace disability coverage',
    ],
    keyPoints: [
      'Tax-free lump-sum payment on diagnosis',
      'Use the money for anything, not just medical bills',
      'Covers conditions such as cancer, heart attack, and stroke (per policy terms)',
      'Return-of-premium options available on some plans',
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'disability-insurance',
    name: 'Disability Insurance',
    category: 'supplemental-health',
    oneLiner: 'Protect the income everything else depends on.',
    intro:
      'Your ability to earn is your most important asset. Disability insurance replaces a portion of your income if an illness or injury keeps you from working, so your bills, mortgage, and family expenses continue to be covered.',
    goodFor: [
      'Self-employed and business owners',
      'Trades and physical occupations',
      'Professionals without group LTD',
      'Commission-based earners',
    ],
    keyPoints: [
      "Monthly benefit while you're unable to work",
      'Short-term and long-term options',
      'Own-occupation definitions available on some plans',
      'Coordinates with any existing workplace coverage',
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'funeral-insurance',
    name: 'Funeral Insurance',
    category: 'final-expense',
    oneLiner: 'Take one burden off your family.',
    intro:
      "Funeral and final-expense insurance is designed to cover funeral arrangements, burial or cremation, and the costs that follow — so your family isn't making financial decisions while grieving.",
    goodFor: [
      'Seniors',
      'Anyone without existing life insurance',
      'Families who want arrangements pre-funded',
    ],
    keyPoints: [
      'Smaller, affordable coverage amounts',
      'Simplified underwriting — often no medical exam',
      'Benefit paid quickly to help with immediate costs',
      "Premiums that don't increase",
    ],
    partnerDisclosure: false,
  },
  {
    slug: 'group-benefits-insurance',
    name: 'Group Benefits Insurance',
    category: 'business',
    oneLiner: 'Benefits that help you keep good people.',
    intro:
      "A group benefits plan gives your employees health, dental, life, and disability coverage through the business. It's one of the most effective tools for attracting and retaining staff, and the cost is generally a deductible business expense.",
    goodFor: [
      'Small and medium businesses',
      'Growing teams',
      'Companies competing for skilled staff',
    ],
    keyPoints: [
      'Health, dental, life, and disability in one plan',
      'Scalable as your team grows',
      'Health Spending Account options',
      'Employer-paid, employee-paid, or cost-shared structures',
    ],
    partnerDisclosure: true,
  },
  {
    slug: 'business-insurance',
    name: 'Business Insurance',
    category: 'business',
    oneLiner: 'Keep the business running, whatever happens to the people in it.',
    intro:
      'Business insurance protects the continuity of your company. It funds buy-sell agreements between partners, covers the loss of a key employee, and makes sure the business can carry on through an unexpected death or disability.',
    goodFor: [
      'Incorporated businesses',
      'Partnerships',
      'Owner-operators with key staff',
    ],
    keyPoints: [
      'Buy-sell agreement funding',
      'Key-person coverage',
      'Business continuity planning',
      'Corporate-owned life insurance strategies',
    ],
    partnerDisclosure: true,
  },
  {
    slug: 'pet-insurance',
    name: 'Pet Insurance',
    category: 'lifestyle',
    oneLiner: 'Care decisions made for the right reasons.',
    intro:
      "Veterinary care can be expensive and unexpected. Pet insurance helps cover accidents, illnesses, and treatments so cost isn't the deciding factor in your pet's care.",
    goodFor: [
      'Dog and cat owners',
      'New pet owners',
      'Multi-pet households',
    ],
    keyPoints: [
      'Accident and illness coverage',
      'Reimbursement on eligible vet bills',
      'Options for routine and wellness care',
      'Plans for dogs and cats of various ages',
    ],
    partnerDisclosure: true,
  },
  {
    slug: 'home-insurance',
    name: 'Home Insurance',
    category: 'property-auto',
    oneLiner: 'Protect the place everything else is built around.',
    intro:
      "Home insurance covers your property, its contents, and your liability as a homeowner, condo owner, or tenant — including additional living costs if you're displaced by a covered loss.",
    goodFor: [
      'Homeowners',
      'Condo owners',
      'Tenants',
      'Landlords',
    ],
    keyPoints: [
      'Building and contents coverage',
      'Personal liability protection',
      'Additional living expenses after a covered loss',
      'Bundling options with auto',
    ],
    partnerDisclosure: true,
  },
  {
    slug: 'auto-insurance',
    name: 'Auto Insurance',
    category: 'property-auto',
    oneLiner: 'Mandatory coverage, reviewed properly.',
    intro:
      "Auto insurance is required in Ontario, but the coverage and cost vary widely. We review your current policy, your driving record, and your usage to make sure you're properly covered without overpaying.",
    goodFor: [
      'New drivers',
      'Newcomers to Canada building Canadian driving history',
      'Multi-vehicle households',
      'Anyone whose rate just went up',
    ],
    keyPoints: [
      'Ontario-compliant mandatory coverage',
      'Optional collision and comprehensive',
      'Multi-vehicle and bundle discounts',
      'Policy review against your current coverage',
    ],
    partnerDisclosure: true,
  },
];

export const getService = (slug) => SERVICES.find((service) => service.slug === slug);

export const getServicesByCategory = (categoryId) =>
  SERVICES.filter((service) => service.category === categoryId);
