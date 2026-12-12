import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import RootLayout from './layout/RootLayout';
import { CmsProvider } from './context/CmsContext';

// Modular Page Components
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ProjectsPage from './pages/ProjectsPage';
import BlogsPage from './pages/BlogsPage';
import FAQsPage from './pages/FAQsPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsConditionsPage from './pages/TermsConditionsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import BlogDetailPage from './pages/BlogDetailPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';

const AdminPortalPage = lazy(() => import('./pages/AdminPortalPage'));

/**
 * App Component
 * Clean, professional architectural router keeping routing isolated and modular.
 */
export default function App() {
  return (
    <CmsProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/admin"
            element={
              <Suspense
                fallback={
                  <div className="min-h-screen w-full bg-[#030712] text-slate-400 flex items-center justify-center text-xs font-mono uppercase tracking-widest">
                    Loading Admin Portal...
                  </div>
                }
              >
                <AdminPortalPage />
              </Suspense>
            }
          />
          <Route path="/" element={<RootLayout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="blogs" element={<BlogsPage />} />
            <Route path="blogs/:id" element={<BlogDetailPage />} />
            <Route path="products/:id" element={<ProductDetailPage />} />
            <Route path="projects/:id" element={<ProjectDetailPage />} />
            <Route path="faqs" element={<FAQsPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="terms-and-conditions" element={<TermsConditionsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </CmsProvider>
  );
}
