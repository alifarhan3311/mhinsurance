export const QUOTE = {
  progress: (step, total) => `Step ${step} of ${total}`,
  next: 'Continue',
  back: 'Back',
  submit: 'Send my request',
  resumed: 'We kept your earlier answers.',
  startOver: 'Start over',
  chosen: 'You asked about',
  unsure: {
    text: 'Not sure what you need?',
    label: 'Book a Consultation',
    to: '/contact#book',
  },
  steps: {
    services: {
      title: 'What do you need?',
      intro: 'Choose everything you want to talk about.',
    },
    about: {
      title: 'About you',
      intro: 'These answers help us narrow down suitable options.',
    },
    details: {
      title: 'A few details',
      intro: 'Your best estimate is fine. We will go over it together.',
    },
    contact: {
      title: 'How should we reach you?',
      intro: 'We reply within one business day, Monday to Friday, 9 to 6.',
    },
  },
  success: {
    title: 'We have your request',
    body: 'We will review it and reply within one business day, Monday to Friday, 9 to 6.',
    urgent: 'If it is urgent, call us:',
    home: { label: 'Back to home page', to: '/' },
  },
  fields: {
    ageBracket: {
      label: 'Age',
      options: ['18–24', '25–34', '35–44', '45–54', '55–64', '65 or over'],
    },
    smoker: { label: 'Have you smoked or used nicotine in the past 12 months?', yes: 'Yes', no: 'No' },
    employmentStatus: {
      label: 'Employment',
      options: ['Employed', 'Self-employed', 'Business owner', 'Student', 'Retired', 'Not working'],
    },
    preferredContact: {
      label: 'Best way to reach you',
      options: [
        { value: 'phone', label: 'Phone' },
        { value: 'email', label: 'Email' },
        { value: 'text', label: 'Text' },
      ],
    },
    preferredTime: {
      label: 'Best time',
      options: ['Any time', 'Morning (9 to 12)', 'Afternoon (12 to 4)', 'Late afternoon (4 to 6)'],
    },
  },
};

// Extra questions on the details step. Each shows when one of its `services` is selected.
export const DETAIL_FIELDS = [
  {
    name: 'coverageAmount',
    services: ['term-life-insurance', 'universal-life-insurance'],
    label: 'Life insurance amount',
    options: [
      'Under $100,000',
      '$100,000 to $249,999',
      '$250,000 to $499,999',
      '$500,000 to $999,999',
      '$1,000,000 or more',
      'Not sure yet',
    ],
  },
  {
    name: 'termLength',
    services: ['term-life-insurance'],
    label: 'Length of term',
    options: ['10 years', '20 years', '30 years', 'Not sure yet'],
  },
  {
    name: 'employees',
    services: ['group-benefits-insurance'],
    label: 'Number of employees',
    options: ['1 to 4', '5 to 9', '10 to 24', '25 to 49', '50 or more'],
  },
  {
    name: 'vehicles',
    services: ['auto-insurance'],
    label: 'Number of vehicles',
    options: ['1', '2', '3', '4 or more'],
  },
  {
    name: 'propertyType',
    services: ['home-insurance'],
    label: 'Type of property',
    options: ['House', 'Condo I own', 'Home I rent', 'Property I rent out'],
  },
  {
    name: 'petType',
    services: ['pet-insurance'],
    label: 'Type of pet',
    options: ['Dog', 'Cat', 'More than one pet'],
  },
  {
    name: 'petAge',
    services: ['pet-insurance'],
    label: 'Age of pet',
    options: ['Under 1 year', '1 to 4 years', '5 to 8 years', '9 years or older'],
  },
];

export const getDetailFields = (selected) =>
  DETAIL_FIELDS.filter(({ services }) => services.some((slug) => selected.includes(slug)));
