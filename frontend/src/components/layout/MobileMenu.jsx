import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import clsx from 'clsx';
import { MAIN_NAV, QUOTE_LINK } from '../../config/nav.js';
import { UI } from '../../content/ui.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useMotion } from '../../hooks/useMotion.js';
import { Button } from '../ui/index.js';
import { OfficeHours, PhoneLinks } from './ContactDetails.jsx';
import Wordmark from './Wordmark.jsx';

export default function MobileMenu({ className }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);
  const location = useLocation();
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const { lockScroll } = useMotion();

  // Close after navigation, and when the window grows to the desktop layout.
  const [last, setLast] = useState({ location, isDesktop });
  if (last.location !== location || last.isDesktop !== isDesktop) {
    setLast({ location, isDesktop });
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    const dialog = dialogRef.current;
    dialog.showModal();
    const unlock = lockScroll();
    return () => {
      unlock();
      dialog.close();
    };
  }, [open, lockScroll]);

  return (
    <div className="ml-auto lg:hidden">
      <button
        type="button"
        aria-label={UI.openMenu}
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        className={clsx('-mr-2 grid size-12 place-items-center rounded-full transition-colors', className)}
      >
        <Menu aria-hidden="true" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label={UI.menu}
        onClose={() => setOpen(false)}
        className="on-ink m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-white"
        data-lenis-prevent
      >
        <div className="flex min-h-full flex-col px-gutter pb-8">
          <div className="flex h-header shrink-0 items-center justify-between">
            <Wordmark className="!flex-row !gap-2 text-lg" />
            <button
              type="button"
              aria-label={UI.closeMenu}
              onClick={() => setOpen(false)}
              className="-mr-3 grid size-12 place-items-center rounded-control"
            >
              <X aria-hidden="true" />
            </button>
          </div>

          <nav aria-label={UI.mainNavigation} className="my-auto py-8">
            <ul>
              {MAIN_NAV.map((item, index) => (
                <li
                  key={item.to}
                  className="animate-link-in"
                  style={{ animationDelay: `${index * 0.06}s` }}
                >
                  <Link to={item.to} className="block py-2 font-medium text-5xl tracking-tight">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Button to={QUOTE_LINK.to} variant="accent" size="lg" arrow className="self-start">
            {QUOTE_LINK.label}
          </Button>
          <PhoneLinks className="mt-6" />
          <OfficeHours className="mt-4 text-sm" />
        </div>
      </dialog>
    </div>
  );
}
