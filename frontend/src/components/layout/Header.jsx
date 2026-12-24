import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Phone } from 'lucide-react';
import clsx from 'clsx';
import { COMPANY } from '../../config/company.js';
import { MAIN_NAV, QUOTE_LINK } from '../../config/nav.js';
import { UI } from '../../content/ui.js';
import { Button, Container } from '../ui/index.js';
import MobileMenu from './MobileMenu.jsx';
import ServicesMenu from './ServicesMenu.jsx';
import Wordmark from './Wordmark.jsx';

const SOLID_AFTER = 80; // px scrolled
const navItem = 'rounded-control px-4 py-2.5 font-medium transition-colors hover:bg-ink/5';

export default function Header() {
  const [solid, setSolid] = useState(false);
  const [phone] = COMPANY.phones;

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > SOLID_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* The blur sits on its own layer: on the header itself it would trap the mobile menu. */}
      <div
        aria-hidden="true"
        className={clsx(
          'absolute inset-0 -z-10 border-b border-ink/10 bg-cream/90 backdrop-blur-md transition-opacity duration-300',
          solid ? 'opacity-100' : 'opacity-0',
        )}
      />
      <Container className="relative flex h-header items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label={UI.mainNavigation} className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV.map((item) => (
              <li key={item.to}>
                {item.menu === 'services' ? (
                  <ServicesMenu label={item.label} className={navItem} />
                ) : (
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => clsx(navItem, isActive && 'text-brand-600')}
                  >
                    {item.label}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={`tel:${phone.tel}`}
            className="inline-flex items-center gap-2 font-medium tabular-nums hover:text-brand"
          >
            <Phone aria-hidden="true" className="size-4" />
            {phone.display}
          </a>
          <Button to={QUOTE_LINK.to}>{QUOTE_LINK.label}</Button>
        </div>

        <MobileMenu />
      </Container>
    </header>
  );
}
