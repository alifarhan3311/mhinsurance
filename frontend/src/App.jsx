import { Suspense, lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import SiteLayout from './components/layout/SiteLayout.jsx';

const AdminRoutes = lazy(() => import('./pages/admin/AdminRoutes.jsx'));

export default function App() {
  return (
    <Suspense fallback={null}>
      <Routes>
        <Route path="/admin/*" element={<AdminRoutes />} />
        <Route path="*" element={<SiteLayout />} />
      </Routes>
    </Suspense>
  );
}
