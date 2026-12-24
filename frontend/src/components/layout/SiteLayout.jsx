import { useEffect } from 'react';
import clsx from 'clsx';
import { UI } from '../../content/ui.js';
import SiteRoutes from '../../pages/SiteRoutes.jsx';
import { useSite } from '../../store/site.js';
import PageTransition from '../animations/PageTransition.jsx';
import { Container } from '../ui/index.js';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import MobileCallBar from './MobileCallBar.jsx';
import SkipLink from './SkipLink.jsx';

export default function SiteLayout() {
  const { banner, load } = useSite();
  useEffect(() => {
    load();
  }, [load]);

  return (
    <>
      <SkipLink />
      <Header />
      <PageTransition>
        {(location) => (
          <>
            <main id="main" tabIndex={-1} className={clsx('min-h-dvh outline-none', banner && 'pt-header')}>
              {banner && (
                <Container as="aside" aria-label={UI.notice} className="py-2">
                  <p className="rounded-control bg-amber/20 px-5 py-3">{banner}</p>
                </Container>
              )}
              <SiteRoutes location={location} />
            </main>
            <Footer />
          </>
        )}
      </PageTransition>
      <MobileCallBar />
    </>
  );
}
