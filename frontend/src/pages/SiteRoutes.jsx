import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import HomePage from './HomePage.jsx';
import NotFoundPage from './NotFoundPage.jsx';

const AboutPage = lazy(() => import('./AboutPage.jsx'));
const ArticlePage = lazy(() => import('./ArticlePage.jsx'));
const CareersPage = lazy(() => import('./CareersPage.jsx'));
const ContactPage = lazy(() => import('./ContactPage.jsx'));
const FaqPage = lazy(() => import('./FaqPage.jsx'));
const LegalPage = lazy(() => import('./LegalPage.jsx'));
const QuotePage = lazy(() => import('./quote/QuotePage.jsx'));
const ResourcesPage = lazy(() => import('./ResourcesPage.jsx'));
const ServicePage = lazy(() => import('./ServicePage.jsx'));
const ServicesPage = lazy(() => import('./ServicesPage.jsx'));

// Component galleries for development. They are left out of production builds.
const MotionPage = import.meta.env.DEV ? lazy(() => import('./dev/MotionPage.jsx')) : null;
const UiKit = import.meta.env.DEV ? lazy(() => import('./dev/UiKit.jsx')) : null;

export default function SiteRoutes({ location }) {
  return (
    <Suspense fallback={null}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:slug" element={<ServicePage key={location.pathname} />} />
        <Route path="/quote" element={<QuotePage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/resources/:slug" element={<ArticlePage key={location.pathname} />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/privacy-policy" element={<LegalPage key="privacy" page="privacy" />} />
        <Route path="/terms" element={<LegalPage key="terms" page="terms" />} />
        <Route
          path="/accessibility"
          element={<LegalPage key="accessibility" page="accessibility" />}
        />
        {UiKit && <Route path="/dev/ui" element={<UiKit />} />}
        {MotionPage && <Route path="/dev/motion" element={<MotionPage />} />}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
