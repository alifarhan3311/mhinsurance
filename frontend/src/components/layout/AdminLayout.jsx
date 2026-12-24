import { useEffect } from 'react';
import { Link, NavLink, Navigate, Outlet, useLocation } from 'react-router-dom';
import clsx from 'clsx';
import { ADMIN_NAV } from '../../config/nav.js';
import { ADMIN } from '../../content/admin.js';
import { UI } from '../../content/ui.js';
import { useAuth } from '../../store/auth.js';
import { Button } from '../ui/index.js';
import SkipLink from './SkipLink.jsx';

/** Admin shell. Visitors who are not logged in go to the login page. */
export default function AdminLayout() {
  const { user, status, check, logOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (useAuth.getState().status !== 'in') check();
  }, [check]);

  if (status === 'checking') {
    return (
      <p role="status" className="p-10">
        {ADMIN.common.loading}
      </p>
    );
  }
  if (status === 'offline') {
    return (
      <div role="alert" className="p-10">
        <p>{ADMIN.common.loadFailed}</p>
        <Button className="mt-4" onClick={check}>
          {ADMIN.common.retry}
        </Button>
      </div>
    );
  }
  if (status === 'out') {
    return <Navigate to="/admin/login" replace state={{ from: location }} />;
  }

  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
      <SkipLink />
      <div className="on-ink flex flex-col gap-4 bg-ink p-4 text-cream lg:sticky lg:top-0 lg:h-dvh lg:p-5">
        <p className="font-display text-xl">{UI.adminTitle}</p>
        <nav aria-label={UI.adminNavigation}>
          <ul className="flex flex-wrap gap-1 lg:flex-col">
            {ADMIN_NAV.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === '/admin'}
                  className={({ isActive }) =>
                    clsx('block rounded-lg px-3 py-2 hover:bg-cream/10', isActive && 'bg-cream/15')
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm lg:mt-auto lg:flex-col lg:items-start">
          <p className="text-cream/80">{user.name}</p>
          <Link to="/" className="underline underline-offset-4">
            {UI.backToSite}
          </Link>
          <button type="button" onClick={logOut} className="underline underline-offset-4">
            {ADMIN.common.logOut}
          </button>
        </div>
      </div>
      <main id="main" tabIndex={-1} className="p-4 outline-none sm:p-6 lg:p-8">
        <Outlet />
      </main>
    </div>
  );
}
