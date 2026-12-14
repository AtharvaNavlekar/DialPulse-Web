import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { FloatingScrollTop } from './FloatingScrollTop';
import { CookieConsentBanner } from '@/components/common/CookieConsentBanner';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen bg-[#F7F9F8] text-[#18211F] w-full max-w-full overflow-x-clip">
      <a href="#main-content" className="skip-to-main">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-grow w-full max-w-full overflow-x-clip focus:outline-none">
        <Outlet />
      </main>
      <Footer />
      <FloatingScrollTop />
      <CookieConsentBanner />
    </div>
  );
}
