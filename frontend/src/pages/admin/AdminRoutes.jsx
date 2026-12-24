import { Route, Routes } from 'react-router-dom';
import { AdminHeading } from '../../components/admin/parts.jsx';
import AdminLayout from '../../components/layout/AdminLayout.jsx';
import { ADMIN } from '../../content/admin.js';
import AppointmentsPage from './AppointmentsPage.jsx';
import ArticleEditorPage from './ArticleEditorPage.jsx';
import ArticlesPage from './ArticlesPage.jsx';
import DashboardPage from './DashboardPage.jsx';
import LeadsPage from './LeadsPage.jsx';
import LoginPage from './LoginPage.jsx';
import SettingsPage from './SettingsPage.jsx';

const leads = <LeadsPage key="leads" title={ADMIN.pages.leads} basePath="/admin/leads" />;
const quotes = (
  <LeadsPage key="quotes" title={ADMIN.pages.quotes} basePath="/admin/quotes" type="quote" />
);

export default function AdminRoutes() {
  return (
    <Routes>
      <Route path="login" element={<LoginPage />} />
      <Route element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        {/* One optional segment, so the list stays in place while a lead is open. */}
        <Route path="leads/:id?" element={leads} />
        <Route path="quotes/:id?" element={quotes} />
        <Route path="appointments" element={<AppointmentsPage />} />
        <Route path="articles" element={<ArticlesPage />} />
        <Route path="articles/new" element={<ArticleEditorPage />} />
        <Route path="articles/:id" element={<ArticleEditorPage />} />
        <Route path="settings" element={<SettingsPage />} />
        <Route path="*" element={<AdminHeading title={ADMIN.pages.notFound} />} />
      </Route>
    </Routes>
  );
}
