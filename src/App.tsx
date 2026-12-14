/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { warmTransientVisitorContext } from '@/lib/fingerprint/fingerprintService';
import { trackEvent } from '@/lib/analytics';
import { Layout } from '@/components/layout/Layout';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import Home from '@/pages/Home';
import Product from '@/pages/Product';
import Solutions from '@/pages/Solutions';
import SolutionDetail from '@/pages/SolutionDetail';
import FeatureDetail from '@/pages/FeatureDetail';
import Security from '@/pages/Security';
import Pricing from '@/pages/Pricing';
import Contact from '@/pages/Contact';
import Privacy from '@/pages/Privacy';
import Terms from '@/pages/Terms';
import Cookies from '@/pages/Cookies';
import Refund from '@/pages/Refund';
import FAQ from '@/pages/FAQ';
import About from '@/pages/About';
import Resources from '@/pages/Resources';
import Features from '@/pages/Features';
import LeadManagementFeature from '@/pages/LeadManagementFeature';
import ComingSoonPage from '@/pages/ComingSoonPage';
import NotFound from '@/pages/NotFound';

function RouteTelemetryTracker() {
  const location = useLocation();

  useEffect(() => {
    warmTransientVisitorContext();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      trackEvent('page_view', {
        pathname: location.pathname,
      });
    }, 0);
    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <RouteTelemetryTracker />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="product" element={<Product />} />
          <Route path="features" element={<Features />} />
          <Route path="features/leads" element={<LeadManagementFeature />} />
          <Route path="features/:id" element={<FeatureDetail />} />
          <Route path="solutions" element={<Solutions />} />
          <Route path="solutions/:slug" element={<SolutionDetail />} />
          <Route path="resources" element={<Resources />} />
          <Route path="security" element={<Security />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<Privacy />} />
          <Route path="terms" element={<Terms />} />
          <Route path="cookies" element={<Cookies />} />
          <Route path="refund" element={<Refund />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="blog" element={<ComingSoonPage />} />
          <Route path="guides" element={<ComingSoonPage />} />
          <Route path="case-studies" element={<ComingSoonPage />} />
          <Route path="compare" element={<ComingSoonPage />} />
          <Route path="careers" element={<ComingSoonPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

