import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import { COMPANY } from '../config/company.js';

// Set at build time from VITE_SITE_URL. See vite.config.js.
const SITE_URL = __SITE_URL__ || window.location.origin;

export const absoluteUrl = (path) => new URL(path, SITE_URL).href;

export function Seo({
  title,
  description,
  image = '/social-card.jpg',
  type = 'website',
  noindex = false,
  jsonLd = [],
}) {
  const { pathname } = useLocation();
  const url = absoluteUrl(pathname);
  const fullTitle = `${title} | ${COMPANY.name}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:site_name" content={COMPANY.name} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:url" content={url} />
      <meta property="og:image" content={absoluteUrl(image)} />
      <meta name="twitter:card" content="summary_large_image" />
      {jsonLd.map((data) => (
        <script key={data['@type']} type="application/ld+json">
          {JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}
        </script>
      ))}
    </Helmet>
  );
}
