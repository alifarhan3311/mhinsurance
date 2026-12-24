import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { PAGES } from '../content/pages.js';
import BasicPage from './BasicPage.jsx';
import ServicePage from './ServicePage.jsx';

// Component gallery for development. It is left out of production builds.
const UiKit = import.meta.env.DEV ? lazy(() => import('./dev/UiKit.jsx')) : null;

export default function SiteRoutes({ location }) {
  return (
    <Suspense fallback={null}>
      <Routes location={location}>
        <Route path="/" element={<BasicPage {...PAGES.home} />} />
        <Route path="/about" element={<BasicPage {...PAGES.about} />} />
        <Route path="/services" element={<BasicPage {...PAGES.services} />} />
        <Route path="/services/:slug" element={<ServicePage />} />
        <Route path="/quote" element={<BasicPage {...PAGES.quote} />} />
        <Route path="/contact" element={<BasicPage {...PAGES.contact} />} />
        <Route path="/resources" element={<BasicPage {...PAGES.resources} />} />
        <Route path="/resources/:slug" element={<BasicPage {...PAGES.article} noindex />} />
        <Route path="/faq" element={<BasicPage {...PAGES.faq} />} />
        <Route path="/careers" element={<BasicPage {...PAGES.careers} />} />
        <Route path="/privacy-policy" element={<BasicPage {...PAGES.privacy} />} />
        <Route path="/terms" element={<BasicPage {...PAGES.terms} />} />
        <Route path="/accessibility" element={<BasicPage {...PAGES.accessibility} />} />
        {UiKit && <Route path="/dev/ui" element={<UiKit />} />}
        <Route path="*" element={<BasicPage {...PAGES.notFound} noindex />} />
      </Routes>
    </Suspense>
  );
}
