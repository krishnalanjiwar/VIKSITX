import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from './components/layout/PublicLayout';
import { AppLayout } from './components/layout/AppLayout';

// Public pages
import LandingPage from './pages/public/LandingPage';
import AboutPage from './pages/public/AboutPage';
import ContactPage from './pages/public/ContactPage';
import LoginPage from './pages/public/LoginPage';

// App pages
import DashboardPage from './pages/app/DashboardPage';
import EstablishmentsPage from './pages/app/EstablishmentsPage';
import EstablishmentDetailPage from './pages/app/EstablishmentDetailPage';
import ComplaintsPage from './pages/app/ComplaintsPage';
import AlertsPage from './pages/app/AlertsPage';
import AnalyticsPage from './pages/app/AnalyticsPage';
import MapPage from './pages/app/MapPage';
import SettingsPage from './pages/app/SettingsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Experience */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        {/* Authentication */}
        <Route path="/login" element={<LoginPage />} />

        {/* Authenticated Application */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/establishments" element={<EstablishmentsPage />} />
          <Route path="/establishments/:id" element={<EstablishmentDetailPage />} />
          <Route path="/complaints" element={<ComplaintsPage />} />
          <Route path="/alerts" element={<AlertsPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
