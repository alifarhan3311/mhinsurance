import { COMPANY } from '../config/company.js';
import { absoluteUrl } from './seo.jsx';

export const agencyJsonLd = () => ({
  '@type': 'InsuranceAgency',
  name: COMPANY.name,
  url: absoluteUrl('/'),
  image: absoluteUrl('/social-card.jpg'),
  email: COMPANY.email,
  telephone: COMPANY.phones.map(({ tel }) => tel),
  address: {
    '@type': 'PostalAddress',
    streetAddress: COMPANY.address.street,
    addressLocality: COMPANY.address.city,
    addressRegion: COMPANY.address.province,
    addressCountry: 'CA',
  },
  areaServed: 'Ontario',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '18:00',
  },
  sameAs: [COMPANY.social.instagram],
});

/** `trail` is a list of `[name, path]`, from the home page down. */
export const breadcrumbJsonLd = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: absoluteUrl(path),
  })),
});

export const faqJsonLd = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({
    '@type': 'Question',
    name: q,
    acceptedAnswer: { '@type': 'Answer', text: a },
  })),
});

export const articleJsonLd = (article, image) => ({
  '@type': 'Article',
  headline: article.title,
  description: article.excerpt,
  image: absoluteUrl(image),
  datePublished: article.publishedAt,
  dateModified: article.updatedAt,
  author: { '@type': 'Organization', name: article.author || COMPANY.name },
  publisher: { '@type': 'Organization', name: COMPANY.name },
});
