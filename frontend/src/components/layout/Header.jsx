import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Phone } from 'lucide-react';
import clsx from 'clsx';
import { COMPANY } from '../../config/company.js';
import { MAIN_NAV, QUOTE_LINK } from '../../config/nav.js';
import { UI } from '../../content/ui.js';
import { useHeader } from '../../store/header.js';
import { Button } from '../ui/index.js';
import MobileMenu from './MobileMenu.jsx';
import ServicesMenu from './ServicesMenu.jsx';
import Wordmark from './Wordmark.jsx';

const SOLID_AFTER = 24; // px scrolled

/** The white tab that holds the logo and cuts into the panel below it. */
function LogoTab() {
  return (
    <div className="absolute left-1/2 top-0 h-[4.75rem] w-56 -translate-x-1/2 text-ink lg:h-20 lg:w-64">
      <svg
        aria-hidden="true"
        viewBox="0 0 256 80"
        preserveAspectRatio="none"
        className="absolute inset-0 size-full"
      >
        <path
          d="M0 0H256V10C240 10 233 17 226 30L209 62C202 75 194 80 180 80H76C62 80 54 75 47 62L30 30C23 17 16 10 0 10Z"
          fill="#fff"
        />
      </svg>
      <div className="relative grid h-full place-items-center pt-1">
        <Wordmark className="p-2 text-base" />
      </div>
    </div>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const overPhoto = useHeader((state) => state.overPhoto);
  const [phone] = COMPANY.phones;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SOLID_AFTER);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const pill = clsx(
    'inline-flex min-h-10 items-center rounded-full border px-3.5 text-sm font-medium transition-colors duration-300 xl:px-4',
    overPhoto
      ? 'border-white/45 text-white hover:bg-white hover:text-ink'
      : 'border-ink/20 text-ink hover:border-ink hover:bg-ink hover:text-white',
  );

  return (
    <header className={clsx('fixed inset-x-0 top-0 z-40', overPhoto && 'on-ink')}>
      {/* The blur sits on its own layer: on the header itself it would trap the mobile menu. */}
      <div
        aria-hidden="true"
        className={clsx(
          'absolute inset-0 -z-10 bg-white/95 backdrop-blur-md transition-opacity duration-300',
          scrolled && !overPhoto ? 'opacity-100' : 'opacity-0',
        )}
      />
      <LogoTab />
      <div className="relative mx-frame flex h-header items-center justify-between px-4 pt-frame lg:px-6">
        <nav aria-label={UI.mainNavigation} className="hidden lg:block">
          <ul className="flex items-center gap-1.5">
            {MAIN_NAV.map((item) => (
              <li key={item.to}>
                {item.menu === 'services' ? (
                  <ServicesMenu label={item.label} className={pill} />
                ) : (
                  <NavLink to={item.to} className={pill}>
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <span aria-hidden="true" className="mr-2 size-1.5 rounded-full bg-amber" />
                        )}
                        {item.label}
                      </>
                    )}
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-1.5 lg:flex">
          <a href={`tel:${phone.tel}`} className={clsx(pill, 'tabular-nums')}>
            <Phone aria-hidden="true" className="mr-2 size-3.5" />
            {phone.display}
          </a>
          <Button to={QUOTE_LINK.to} arrow className="!min-h-10 !pr-1">
            {QUOTE_LINK.label}
          </Button>
        </div>

        <MobileMenu className={overPhoto ? 'text-white' : 'text-ink'} />
      </div>
    </header>
  );
}
