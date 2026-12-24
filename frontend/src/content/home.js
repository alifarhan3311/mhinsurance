export const HOME = {
  hero: {
    // Read out as one sentence. On screen, the last word changes with the photo.
    title: 'Let’s protect your home, your drive, your family, your business and your pets.',
    lead: 'Let’s protect your',
    intro: 'Insurance for Ontario families and small businesses, with advice before any product.',
    primary: { label: 'Get a Free Quote', to: '/quote' },
    secondary: { label: 'Book a Consultation', to: '/contact#book' },
    licence: 'Licensed in Ontario. Part of Experior Financial Group.',
    choose: 'Choose what to protect',
    pause: 'Pause the slideshow',
    play: 'Play the slideshow',
    // `image` is a key in content/heroImages.js.
    scenes: [
      { image: 'home', word: 'home', label: 'Home', service: 'home-insurance' },
      { image: 'drive', word: 'drive', label: 'Auto', service: 'auto-insurance' },
      { image: 'family', word: 'family', label: 'Life', service: 'term-life-insurance' },
      { image: 'business', word: 'business', label: 'Business', service: 'business-insurance' },
      { image: 'pets', word: 'pets', label: 'Pets', service: 'pet-insurance' },
    ],
  },
  hub: {
    title: 'Everything you count on, under one shield.',
    intro: 'Pick a type of insurance to see who it suits and what it covers.',
    all: { label: 'See all 11 services', to: '/services' },
    // Clockwise from the top.
    tiles: [
      { label: 'Home', service: 'home-insurance' },
      { label: 'Auto', service: 'auto-insurance' },
      { label: 'Life', service: 'term-life-insurance' },
      { label: 'Business', service: 'business-insurance' },
      { label: 'Benefits', service: 'group-benefits-insurance' },
      { label: 'Pets', service: 'pet-insurance' },
      { label: 'Disability', service: 'disability-insurance' },
      { label: 'Health', service: 'health-insurance' },
    ],
    bundleTitle: 'Bring it all to one office.',
    before: '11 phone calls',
    from: 11,
    unit: 'call',
    bundleNote: 'Eleven types of insurance, one conversation',
    bundleCta: { label: 'Get a Free Quote', to: '/quote' },
  },
  deck: {
    title: 'Eleven ways to be covered.',
    intro: 'Drag the cards, or use the arrows. Open one to see who it suits.',
    previous: 'Previous service',
    next: 'Next service',
  },
  carriers: {
    title: 'Connected to the carriers Canadians know.',
    pause: 'Pause',
    play: 'Play',
  },
  why: {
    title: 'Why MH Insurance.',
    // `tab` is the short label on the folder. `photo` is a key in content/images.js.
    pillars: [
      {
        tab: 'Advice',
        photo: 'consultation',
        title: 'Independent advice, many carriers',
        body: 'We compare options from several insurers and explain how they differ, so you can choose with the facts in front of you.',
      },
      {
        tab: 'Local',
        photo: 'shop-owner',
        title: 'Local to Scarborough, serving all of Ontario',
        body: 'Visit our office on Markham Road, or meet us by phone from anywhere in the province.',
      },
      {
        tab: 'Plan',
        photo: 'paperwork',
        title: 'A plan, not just a policy',
        body: 'We start with your income, debts, family and goals. The product comes after we understand the need.',
      },
      {
        tab: 'Aftercare',
        photo: 'three-generations',
        title: "We're here after the paperwork",
        body: 'Life changes. We review your coverage with you when you move, marry, have children or change jobs.',
      },
    ],
  },
  how: {
    title: 'How it works.',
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
  testimonials: {
    title: 'What clients say.',
    previous: 'Previous testimonial',
    next: 'Next testimonial',
  },
  resources: {
    title: 'Read before you decide.',
    all: { label: 'All resources', to: '/resources' },
  },
  finalCta: {
    image: 'family',
    title: 'Let’s talk about what you want to protect.',
    intro: 'Leave your number and we will call you back during office hours. Or call us now.',
  },
};
