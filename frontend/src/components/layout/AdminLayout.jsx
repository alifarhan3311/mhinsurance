import { Link, NavLink, Outlet } from 'react-router-dom';
import clsx from 'clsx';
import { ADMIN_NAV } from '../../config/nav.js';
import { UI } from '../../content/ui.js';
import SkipLink from './SkipLink.jsx';

export default function AdminLayout() {
  return (
    <div className="min-h-dvh bg-white lg:grid lg:grid-cols-[15rem_1fr]">
      <SkipLink />
      <div className="on-ink flex flex-col gap-4 bg-ink p-4 text-cream lg:p-6">
        <p className="font-display text-xl">{UI.adminTitle}</p>
        <nav aria-label={UI.adminNavigation}>
          <ul className="flex flex-wrap gap-1 lg:flex-col">
            {ADMIN_NAV.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/admin'}
                  className={({ isActive }) =>
                    clsx('block rounded-lg px-3 py-2 text-sm hover:bg-cream/10', isActive && 'bg-cream/15')
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <Link to="/" className="text-sm underline underline-offset-4 lg:mt-auto">
          {UI.backToSite}
        </Link>
      </div>
      <main id="main" tabIndex={-1} className="p-6 outline-none lg:p-10">
        <Outlet />
      </main>
    </div>
  );
}
