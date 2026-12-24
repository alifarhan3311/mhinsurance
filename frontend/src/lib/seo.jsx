import { Helmet } from 'react-helmet-async';
import { COMPANY } from '../config/company.js';

export function Seo({ title, description, noindex = false }) {
  return (
    <Helmet>
      <title>{`${title} | ${COMPANY.name}`}</title>
      {description && <meta name="description" content={description} />}
      {noindex && <meta name="robots" content="noindex" />}
    </Helmet>
  );
}
