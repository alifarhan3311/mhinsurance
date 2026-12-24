// Everything here is sample content. Set TODO_REPLACE to false only after real content is supplied.
export const TODO_REPLACE = true;

// Keep false until real team members have agreed to appear on the site.
export const SHOW_TEAM = false;

// Shown on the legal pages until a lawyer has reviewed them.
export const LEGAL_REVIEW_PENDING = true;

export const PLACEHOLDER_NOTICE = 'Sample content: replace before launch';
export const PLACEHOLDER_TESTIMONIAL_LABEL = 'Sample testimonial';

export const PLACEHOLDER_TESTIMONIALS = [
  {
    id: 1,
    quote:
      '[Sample text] A client describes how their first meeting went and what they understood afterwards.',
    name: '[Client name]',
    detail: '[City and type of coverage]',
  },
  {
    id: 2,
    quote:
      '[Sample text] A business owner explains what changed for their team after setting up a benefits plan.',
    name: '[Client name]',
    detail: '[City and type of coverage]',
  },
  {
    id: 3,
    quote: '[Sample text] A family explains how their coverage was reviewed after buying a home.',
    name: '[Client name]',
    detail: '[City and type of coverage]',
  },
];

export const PLACEHOLDER_CARRIERS = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  name: `Carrier logo ${index + 1}`,
}));

export const PLACEHOLDER_TEAM = [
  { id: 1, name: '[Team member name]', role: '[Role]', bio: '[Short biography]', photo: null },
  { id: 2, name: '[Team member name]', role: '[Role]', bio: '[Short biography]', photo: null },
];
