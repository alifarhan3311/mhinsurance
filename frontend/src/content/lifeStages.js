// Life-stage selector on the home page. `slug` must match a service in services.js.
export const LIFE_STAGES = [
  {
    id: 'new-to-canada',
    label: 'New to Canada',
    services: [
      {
        slug: 'health-insurance',
        reason: 'Provincial plans leave gaps in prescriptions, dental and vision.',
      },
      {
        slug: 'term-life-insurance',
        reason: 'Protect the people who rely on your income while you get settled.',
      },
      {
        slug: 'auto-insurance',
        reason: 'We can review how your driving history abroad may be considered.',
      },
    ],
  },
  {
    id: 'starting-a-family',
    label: 'Starting a family',
    services: [
      {
        slug: 'term-life-insurance',
        reason: 'Cover the years when your children depend on your income.',
      },
      {
        slug: 'critical-illness-insurance',
        reason: 'A lump sum gives you room to focus on recovery and family.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Your income pays for everything else, so protect it too.',
      },
    ],
  },
  {
    id: 'buying-a-home',
    label: 'Buying a home',
    services: [
      {
        slug: 'home-insurance',
        reason: 'Mortgage lenders usually ask for it before closing.',
      },
      {
        slug: 'term-life-insurance',
        reason: 'Match the term to your mortgage so your family can stay in the home.',
      },
    ],
  },
  {
    id: 'self-employed',
    label: 'Self-employed',
    services: [
      {
        slug: 'disability-insurance',
        reason: 'Without an employer plan, nobody else replaces your income.',
      },
      {
        slug: 'health-insurance',
        reason: 'Get prescription, dental and vision coverage of your own.',
      },
      {
        slug: 'business-insurance',
        reason: 'Plan for the business to continue if something happens to you.',
      },
    ],
  },
  {
    id: 'planning-retirement',
    label: 'Planning retirement',
    services: [
      {
        slug: 'universal-life-insurance',
        reason: 'Lifetime coverage can form part of an estate plan.',
      },
      {
        slug: 'health-insurance',
        reason: 'Replace the benefits you lose when you leave a group plan.',
      },
      {
        slug: 'funeral-insurance',
        reason: 'Set money aside so final expenses do not fall to your family.',
      },
    ],
  },
  {
    id: 'running-a-business',
    label: 'Running a business',
    services: [
      {
        slug: 'group-benefits-insurance',
        reason: 'Help attract and keep good people.',
      },
      {
        slug: 'business-insurance',
        reason: 'Fund a buy-sell agreement or cover the loss of a key person.',
      },
      {
        slug: 'disability-insurance',
        reason: 'Protect your own income as well as the company.',
      },
    ],
  },
];
