import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

import HomePage from './pages/HomePage';
import PackagesPage from './pages/PackagesPage';
import PackageDetailPage from './pages/PackageDetailPage';
import DestinationsPage from './pages/DestinationsPage';
import DestinationDetailPage from './pages/DestinationDetailPage';
import HotelsPage from './pages/HotelsPage';
import CustomTourPage from './pages/CustomTourPage';
import HoneymoonPage from './pages/HoneymoonPage';
import ActivitiesPage from './pages/ActivitiesPage';
import TransportPage from './pages/TransportPage';
import TravelStoriesPage from './pages/TravelStoriesPage';
import OwnerStoriesManagerPage from './pages/OwnerStoriesManagerPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import LegalPage from './pages/LegalPage';
import AdminPage from './pages/AdminPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <DataProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#1E2321]">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/packages" element={<PackagesPage />} />
              <Route path="/packages/:slug" element={<PackageDetailPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="/destinations/:slug" element={<DestinationDetailPage />} />
              <Route path="/hotels" element={<HotelsPage />} />
              <Route path="/transport" element={<TransportPage />} />
              <Route path="/custom-tour" element={<CustomTourPage />} />
              <Route path="/honeymoon" element={<HoneymoonPage />} />
              <Route path="/activities" element={<ActivitiesPage />} />
              <Route path="/travel-stories" element={<TravelStoriesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/manage-travel-stories-4em-owner" element={<OwnerStoriesManagerPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
              <Route path="/terms-and-conditions" element={<LegalPage type="terms" />} />
              <Route path="/cancellation-policy" element={<LegalPage type="cancellation" />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </BrowserRouter>
    </DataProvider>
  );
}
