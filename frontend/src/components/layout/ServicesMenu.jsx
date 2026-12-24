import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import { ALL_SERVICES_LINK } from '../../config/nav.js';
import { SERVICE_CATEGORIES, getServicesByCategory } from '../../content/services.js';

export default function ServicesMenu({ label, className }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const panelId = useId();
  const location = useLocation();

  // Close after any navigation, including one from outside the menu.
  const [lastLocation, setLastLocation] = useState(location);
  if (location !== lastLocation) {
    setLastLocation(location);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      buttonRef.current.focus();
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      onBlur={(event) => {
        if (event.relatedTarget && !rootRef.current.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={clsx('gap-1.5', className)}
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          className={clsx('size-4 transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <div
        id={panelId}
        hidden={!open}
        className="absolute inset-x-0 top-full mt-1 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-panel border border-ink/10 bg-white p-8 text-ink shadow-[0_24px_60px_-24px_rgba(20,18,14,0.35)]"
        data-lenis-prevent
      >
        <ul className="grid grid-cols-3 gap-x-10 gap-y-8">
          {SERVICE_CATEGORIES.map((category) => (
            <li key={category.id}>
              <p className="text-sm text-stone-600">{category.name}</p>
              <ul className="mt-2">
                {getServicesByCategory(category.id).map((service) => (
                  <li key={service.slug}>
                    <Link
                      to={`/services/${service.slug}`}
                      className="block py-1.5 font-medium text-xl hover:text-stone-600"
                    >
                      {service.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <Link
          to={ALL_SERVICES_LINK.to}
          className="mt-8 inline-block font-medium text-ink underline underline-offset-4 hover:text-stone-600"
        >
          {ALL_SERVICES_LINK.label}
        </Link>
      </div>
    </div>
  );
}
