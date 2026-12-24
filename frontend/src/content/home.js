export const HOME = {
  hero: {
    eyebrow: 'Licensed in Ontario · Part of Experior Financial Group',
    title: 'Building financial foundations for families.',
    intro:
      'We help Ontario families and small businesses choose insurance that fits their lives, with advice before any product.',
    primary: { label: 'Get a Free Quote', to: '/quote' },
    secondary: { label: 'Book a Consultation', to: '/contact#book' },
    callUs: 'Call us',
    photo: 'family-bike',
  },
  carriers: {
    title: 'Connected to the carriers Canadians know.',
    pause: 'Pause',
    play: 'Play',
  },
  services: {
    title: 'Eleven ways to protect what you have built',
    tabsLabel: 'Service categories',
    all: { label: 'See all services', to: '/services' },
    // Groups for the tabs on the home page.
    tabs: [
      { id: 'life', label: 'Life', categories: ['life', 'final-expense'] },
      { id: 'health', label: 'Health', categories: ['supplemental-health'] },
      { id: 'business', label: 'Business', categories: ['business'] },
      { id: 'property-auto', label: 'Property & Auto', categories: ['property-auto'] },
      { id: 'lifestyle', label: 'Lifestyle', categories: ['lifestyle'] },
    ],
  },
  why: {
    title: 'Why MH Insurance',
    photo: 'consultation',
    pillars: [
      {
        title: 'Independent advice, many carriers',
        body: 'We compare options from several insurers and explain how they differ, so you can choose with the facts in front of you.',
      },
      {
        title: 'Local to Scarborough, serving all of Ontario',
        body: 'Visit our office on Markham Road, or meet us by phone from anywhere in the province.',
      },
      {
        title: 'A plan, not just a policy',
        body: 'We start with your income, debts, family and goals. The product comes after we understand the need.',
      },
      {
        title: "We're here after the paperwork",
        body: 'Life changes. We review your coverage with you when you move, marry, have children or change jobs.',
      },
    ],
  },
  how: {
    title: 'How it works',
    intro: 'Four steps from the first call to coverage you understand.',
    steps: [
      {
        title: 'Free consultation',
        body: 'Tell us about your family, your work and what worries you. There is no charge and no obligation.',
      },
      {
        title: 'Needs analysis',
        body: 'We work out what your household or business would need if something went wrong, and what you already have in place.',
      },
      {
        title: 'Compare carriers and options',
        body: 'We show you suitable options side by side and explain the terms, limits and exclusions in plain language.',
      },
      {
        title: 'Apply and stay covered',
        body: 'We help you complete the application, answer follow-up questions, and review your coverage as life changes.',
      },
    ],
  },
  lifeStages: {
    title: 'Where are you right now?',
    prefix: "I'm…",
    resultsTitle: 'Worth a look',
  },
  stats: {
    title: 'MH Insurance in brief',
    items: [
      { number: 11, label: 'insurance products' },
      { text: 'Mon–Fri', label: 'support from 9 to 6' },
      { text: 'Ontario', label: 'licensed' },
      { text: 'Canada-wide', label: 'network we are part of' },
    ],
  },
  testimonials: {
    title: 'What clients say',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
  },
  resources: {
    title: 'Read before you decide',
    all: { label: 'All resources', to: '/resources' },
  },
  finalCta: {
    title: 'Let’s talk about what you want to protect.',
    intro: 'Leave your number and we will call you back during office hours. Or call us now.',
  },
};
