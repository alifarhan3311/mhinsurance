import PageTransition from '../animations/PageTransition.jsx';
import SiteRoutes from '../../pages/SiteRoutes.jsx';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import SkipLink from './SkipLink.jsx';

export default function SiteLayout() {
  return (
    <>
      <SkipLink />
      <Header />
      <PageTransition>
        {(location) => (
          <>
            <main id="main" tabIndex={-1} className="min-h-dvh pt-header outline-none">
              <SiteRoutes location={location} />
            </main>
            <Footer />
          </>
        )}
      </PageTransition>
    </>
  );
}
