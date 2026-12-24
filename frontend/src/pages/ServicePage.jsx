import { useParams } from 'react-router-dom';
import { PAGES } from '../content/pages.js';
import { getService } from '../content/services.js';
import BasicPage from './BasicPage.jsx';

export default function ServicePage() {
  const { slug } = useParams();
  const service = getService(slug);
  if (!service) return <BasicPage {...PAGES.notFound} noindex />;
  return <BasicPage title={service.name} heading={service.name} intro={service.oneLiner} />;
}
