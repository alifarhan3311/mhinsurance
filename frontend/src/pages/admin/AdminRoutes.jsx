import { Route, Routes } from 'react-router-dom';
import AdminLayout from '../../components/layout/AdminLayout.jsx';
import { ADMIN_PAGES } from '../../content/pages.js';
import { Seo } from '../../lib/seo.jsx';

function AdminPage({ title }) {
  return (
    <>
      <Seo title={title} noindex />
      <h1 className="text-heading">{title}</h1>
    </>
  );
}

function LoginPage() {
  return (
    <main className="grid min-h-dvh place-items-center bg-cream-100 p-6">
      <AdminPage title={ADMIN_PAGES.login} />
    </main>
  );
}

// Empty screens with no data. The login guard is added with the admin panel in phase 9.
export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<AdminLayout />}>
        <Route index element={<AdminPage title={ADMIN_PAGES.dashboard} />} />
        <Route path="leads" element={<AdminPage title={ADMIN_PAGES.leads} />} />
        <Route path="leads/:id" element={<AdminPage title={ADMIN_PAGES.lead} />} />
        <Route path="quotes" element={<AdminPage title={ADMIN_PAGES.quotes} />} />
        <Route path="appointments" element={<AdminPage title={ADMIN_PAGES.appointments} />} />
        <Route path="articles" element={<AdminPage title={ADMIN_PAGES.articles} />} />
        <Route path="settings" element={<AdminPage title={ADMIN_PAGES.settings} />} />
        <Route path="*" element={<AdminPage title={ADMIN_PAGES.notFound} />} />
      </Route>
    </Routes>
  );
}
